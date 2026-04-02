from rest_framework import generics, status, viewsets
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.permissions import IsAdminUser
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model
from django.utils import timezone
from .serializers import UserSerializer, RegisterSerializer
from .permissions import IsAdmin, IsSuperAdmin
from apps.notifications.models import Notification

User = get_user_model()


class RegisterView(generics.CreateAPIView):
    """
    Регистрация нового пользователя
    Статус по умолчанию: pending (требует одобрения админа)
    """
    queryset = User.objects.all()
    permission_classes = [AllowAny]
    serializer_class = RegisterSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()

        # НЕ генерируем токены для pending пользователей
        return Response({
            'user': UserSerializer(user).data,
            'message': 'Registration successful! Please wait for admin approval.',
            'status': 'pending'
        }, status=status.HTTP_201_CREATED)


class ProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user


class UserManagementViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet для управления пользователями (только для админов)
    """
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated, IsAdmin]

    def get_queryset(self):
        queryset = User.objects.all()

        # Фильтр по статусу
        status_filter = self.request.query_params.get('status')
        if status_filter:
            queryset = queryset.filter(status=status_filter)

        # Фильтр по роли
        role_filter = self.request.query_params.get('role')
        if role_filter:
            queryset = queryset.filter(role=role_filter)

        return queryset.order_by('-created_at')

    @action(detail=True, methods=['post'], permission_classes=[IsAdmin])
    def approve(self, request, pk=None):
        """
        Одобрить регистрацию пользователя
        """
        user = self.get_object()

        if user.status == 'approved':
            return Response({'error': 'User already approved'}, status=400)

        user.status = 'approved'
        user.approved_by = request.user
        user.approved_at = timezone.now()
        user.is_active = True
        user.save()

        # Отправляем уведомление
        Notification.objects.create(
            user=user,
            notification_type='account_approved',
            title='Account Approved! 🎉',
            message='Your account has been approved. You can now login and access all features.',
            link='/login'
        )

        return Response({
            'status': 'approved',
            'message': f'User {user.username} has been approved'
        })

    @action(detail=True, methods=['post'], permission_classes=[IsAdmin])
    def reject(self, request, pk=None):
        """
        Отклонить регистрацию пользователя
        """
        user = self.get_object()
        reason = request.data.get('reason', 'No reason provided')

        user.status = 'rejected'
        user.is_active = False
        user.save()

        # Отправляем уведомление
        Notification.objects.create(
            user=user,
            notification_type='account_rejected',
            title='Account Registration Rejected',
            message=f'Your registration has been rejected. Reason: {reason}',
        )

        return Response({
            'status': 'rejected',
            'reason': reason
        })

    @action(detail=True, methods=['post'], permission_classes=[IsSuperAdmin])
    def change_role(self, request, pk=None):
        """
        Изменить роль пользователя (только супер-админ)
        """
        user = self.get_object()
        new_role = request.data.get('role')

        if new_role not in dict(User.ROLE_CHOICES):
            return Response({'error': 'Invalid role'}, status=400)

        # Проверка email для модераторов
        if new_role in ['moderator', 'admin', 'super_admin']:
            if not user.email.endswith('@qazaqlyq.kz'):
                return Response({
                    'error': 'Only users with @qazaqlyq.kz email can be moderators/admins'
                }, status=400)

        old_role = user.role
        user.role = new_role
        user.save()

        # Уведомление
        Notification.objects.create(
            user=user,
            notification_type='role_changed',
            title='Your Role Has Changed',
            message=f'Your role has been changed from {old_role} to {new_role}',
        )

        return Response({
            'message': f'Role changed from {old_role} to {new_role}',
            'user': UserSerializer(user).data
        })

    @action(detail=False, methods=['get'])
    def pending_users(self, request):
        """
        Получить список пользователей, ожидающих одобрения
        """
        pending = User.objects.filter(status='pending').order_by('-created_at')
        serializer = self.get_serializer(pending, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def stats(self, request):
        """
        Статистика пользователей для админ-панели
        """
        return Response({
            'total': User.objects.count(),
            'pending': User.objects.filter(status='pending').count(),
            'approved': User.objects.filter(status='approved').count(),
            'rejected': User.objects.filter(status='rejected').count(),
            'moderators': User.objects.filter(role='moderator').count(),
            'admins': User.objects.filter(role__in=['admin', 'super_admin']).count(),
        })


@api_view(['POST'])
@permission_classes([AllowAny])
def custom_login(request):
    """
    Кастомный логин с проверкой статуса одобрения
    """
    from rest_framework_simplejwt.views import TokenObtainPairView
    from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

    serializer = TokenObtainPairSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    user = User.objects.get(email=request.data['email'])

    # Проверяем статус
    if user.status != 'approved':
        return Response({
            'error': 'Account not approved',
            'status': user.status,
            'message': 'Your account is pending approval. Please wait for admin to approve.'
        }, status=403)

    # Генерируем токены
    refresh = RefreshToken.for_user(user)

    return Response({
        'refresh': str(refresh),
        'access': str(refresh.access_token),
        'user': UserSerializer(user).data
    })



@api_view(['GET'])
@permission_classes([IsAdminUser])
def users_count(request):
    """
    Возвращает количество пользователей (для админ панели)
    """
    return Response({
        'total_users': User.objects.count(),
        'pending_users': User.objects.filter(status='pending').count(),
        'approved_users': User.objects.filter(status='approved').count(),
        'rejected_users': User.objects.filter(status='rejected').count(),
    })
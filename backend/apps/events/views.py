from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters
from .models import Event
from .serializers import EventSerializer
from apps.users.permissions import CanCreateEvents, IsModerator


class EventViewSet(viewsets.ModelViewSet):
    serializer_class = EventSerializer
    permission_classes = [CanCreateEvents]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['event_type', 'city', 'is_featured', 'status']
    search_fields = ['title_en', 'title_ru', 'title_kz', 'description_en', 'description_ru', 'description_kz']
    ordering_fields = ['date', 'created_at']

    def get_queryset(self):
        qs = Event.objects.all()

        # Обычные пользователи видят только approved события
        if not self.request.user.is_authenticated or not self.request.user.is_moderator:
            qs = qs.filter(status='approved')

        # Модераторы видят всё
        status_param = self.request.query_params.get('status')
        if status_param and self.request.user.is_moderator:
            qs = qs.filter(status=status_param)

        return qs.order_by('date', 'time')

    def perform_create(self, serializer):
        # События созданные модераторами/админами автоматически approved
        if self.request.user.can_create_events():
            serializer.save(created_by=self.request.user, status='approved')
        else:
            serializer.save(created_by=self.request.user, status='pending')

    @action(detail=True, methods=['post'], permission_classes=[IsModerator])
    def approve(self, request, pk=None):
        """Одобрить событие"""
        event = self.get_object()
        event.status = 'approved'
        event.save()
        return Response({'status': 'approved', 'message': 'Event approved successfully'})

    @action(detail=True, methods=['post'], permission_classes=[IsModerator])
    def reject(self, request, pk=None):
        """Отклонить событие"""
        event = self.get_object()
        event.status = 'rejected'
        event.save()
        return Response({'status': 'rejected', 'message': 'Event rejected'})

    @action(detail=False, methods=['get'], permission_classes=[IsModerator])
    def pending(self, request):
        """Получить список ожидающих модерации событий"""
        pending_events = Event.objects.filter(status='pending')
        serializer = self.get_serializer(pending_events, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def register(self, request, pk=None):
        """Зарегистрироваться на событие"""
        event = self.get_object()

        if event.is_full:
            return Response(
                {'error': 'Event is full'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if event.registered_users.filter(id=request.user.id).exists():
            return Response(
                {'error': 'Already registered'},
                status=status.HTTP_400_BAD_REQUEST
            )

        event.registered_users.add(request.user)
        return Response({'status': 'registered', 'message': 'Successfully registered for event'})

    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def unregister(self, request, pk=None):
        """Отменить регистрацию"""
        event = self.get_object()

        if not event.registered_users.filter(id=request.user.id).exists():
            return Response(
                {'error': 'Not registered'},
                status=status.HTTP_400_BAD_REQUEST
            )

        event.registered_users.remove(request.user)
        return Response({'status': 'unregistered', 'message': 'Successfully unregistered from event'})
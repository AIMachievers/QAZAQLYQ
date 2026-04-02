from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from django_filters.rest_framework import DjangoFilterBackend
from .models import Category, Tradition
from .serializers import CategorySerializer, TraditionSerializer
from apps.users.permissions import CanCreateTraditions, IsModerator


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticatedOrReadOnly]


class TraditionViewSet(viewsets.ModelViewSet):
    serializer_class = TraditionSerializer
    permission_classes = [CanCreateTraditions]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category', 'season', 'status']
    search_fields = ['title_en', 'title_ru', 'title_kz', 'content_en', 'content_ru', 'content_kz']
    ordering_fields = ['popularity', 'views_count', 'created_at']

    def get_queryset(self):
        qs = Tradition.objects.all()

        # Обычные пользователи видят только approved традиции
        if not self.request.user.is_authenticated or not self.request.user.is_moderator:
            qs = qs.filter(status='approved')

        # Модераторы видят всё
        status_param = self.request.query_params.get('status')
        if status_param and self.request.user.is_moderator:
            qs = qs.filter(status=status_param)

        return qs

    def perform_create(self, serializer):
        # Традиции созданные модераторами/админами автоматически approved
        if self.request.user.can_create_traditions():
            serializer.save(status='approved')
        else:
            serializer.save(status='pending')

    @action(detail=True, methods=['post'], permission_classes=[IsModerator])
    def approve(self, request, pk=None):
        """Одобрить традицию"""
        tradition = self.get_object()
        tradition.status = 'approved'
        tradition.save()
        return Response({'status': 'approved', 'message': 'Tradition approved successfully'})

    @action(detail=True, methods=['post'], permission_classes=[IsModerator])
    def reject(self, request, pk=None):
        """Отклонить традицию"""
        tradition = self.get_object()
        tradition.status = 'rejected'
        tradition.save()
        return Response({'status': 'rejected', 'message': 'Tradition rejected'})

    @action(detail=False, methods=['get'], permission_classes=[IsModerator])
    def pending(self, request):
        """Получить список ожидающих модерации традиций"""
        pending_traditions = Tradition.objects.filter(status='pending')
        serializer = self.get_serializer(pending_traditions, many=True)
        return Response(serializer.data)
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from django_filters.rest_framework import DjangoFilterBackend
from django.utils import timezone
from .models import Article
from .serializers import ArticleSerializer
from apps.notifications.models import Notification


class ArticleViewSet(viewsets.ModelViewSet):
    queryset = Article.objects.all()
    serializer_class = ArticleSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['status', 'category', 'author']

    def get_queryset(self):
        queryset = Article.objects.all()
        if not self.request.user.is_staff:
            queryset = queryset.filter(status='approved') | queryset.filter(author=self.request.user)
        return queryset

    def perform_create(self, serializer):
        serializer.save(author=self.request.user, status='pending')

    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def approve(self, request, pk=None):
        article = self.get_object()
        article.status = 'approved'
        article.reviewed_by = request.user
        article.reviewed_at = timezone.now()
        article.save()

        # Create notification
        Notification.objects.create(
            user=article.author,
            notification_type='article_approved',
            title='Article Approved!',
            message=f'Your article "{article.title_en or article.title_ru or article.title_kz}" has been approved.',
            link=f'/articles/{article.id}'
        )

        return Response({'status': 'approved'})

    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def reject(self, request, pk=None):
        article = self.get_object()
        article.status = 'rejected'
        article.rejection_reason = request.data.get('reason', '')
        article.reviewed_by = request.user
        article.reviewed_at = timezone.now()
        article.save()

        # Create notification
        Notification.objects.create(
            user=article.author,
            notification_type='article_rejected',
            title='Article Rejected',
            message=f'Your article has been rejected. Reason: {article.rejection_reason}',
            link=f'/articles/{article.id}'
        )

        return Response({'status': 'rejected', 'reason': article.rejection_reason})

    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def my_articles(self, request):
        articles = Article.objects.filter(author=request.user)
        serializer = self.get_serializer(articles, many=True)
        return Response(serializer.data)

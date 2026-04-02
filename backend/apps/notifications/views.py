# backend/apps/notifications/views.py
from rest_framework import viewsets
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from django.contrib.auth import get_user_model
from .models import Notification
from .serializers import NotificationSerializer

User = get_user_model()


class NotificationViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = NotificationSerializer
    permission_classes = [IsAuthenticated]
    queryset = Notification.objects.all()

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user)

    @action(detail=True, methods=['post'])
    def mark_read(self, request, pk=None):
        notification = self.get_object()
        notification.is_read = True
        notification.save()
        return Response({'status': 'marked as read'})

    @action(detail=False, methods=['post'])
    def mark_all_read(self, request):
        self.get_queryset().update(is_read=True)
        return Response({'status': 'all marked as read'})

    @action(detail=False, methods=['post'], permission_classes=[IsAdminUser])
    def broadcast(self, request):
        """Send notification to all users"""
        notification_type = request.data.get('type', 'admin_announcement')
        title = request.data.get('title')
        message = request.data.get('message')
        link = request.data.get('link', '')

        if not title or not message:
            return Response({'error': 'Title and message are required'}, status=400)

        # Create notification for all users
        users = User.objects.all()
        notifications = [
            Notification(
                user=user,
                notification_type=notification_type,
                title=title,
                message=message,
                link=link
            )
            for user in users
        ]
        Notification.objects.bulk_create(notifications)

        return Response({
            'status': 'success',
            'count': len(notifications),
            'message': f'Notification sent to {len(notifications)} users'
        })
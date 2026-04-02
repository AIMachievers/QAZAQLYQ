from django.db import models
from django.contrib.auth import get_user_model
from django.utils.text import slugify

User = get_user_model()
class Notification(models.Model):
    TYPE_CHOICES = [
        ('comment_reply', 'Comment Reply'),
        ('new_tradition', 'New Tradition'),
        ('article_approved', 'Article Approved'),
        ('article_rejected', 'Article Rejected'),
        ('new_event', 'New Event'),
        ('admin_announcement', 'Admin Announcement'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notifications')
    notification_type = models.CharField(max_length=30, choices=TYPE_CHOICES)

    title = models.CharField(max_length=200)
    message = models.TextField()

    # Optional link
    link = models.CharField(max_length=500, blank=True)

    # Metadata
    payload = models.JSONField(default=dict, blank=True)
    is_read = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.notification_type} for {self.user.username}"
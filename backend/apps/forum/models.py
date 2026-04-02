
# backend/apps/forum/models.py
from django.db import models
from django.contrib.auth import get_user_model
from django.utils.text import slugify

User = get_user_model()


class ForumCategory(models.Model):
    name_en = models.CharField(max_length=100)
    name_ru = models.CharField(max_length=100)
    name_kz = models.CharField(max_length=100)
    description_en = models.TextField()
    description_ru = models.TextField()
    description_kz = models.TextField()
    slug = models.SlugField(unique=True)
    icon = models.CharField(max_length=50, blank=True)
    order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', 'name_en']
        verbose_name_plural = 'Forum Categories'

    def __str__(self):
        return self.name_en


class ForumTopic(models.Model):
    category = models.ForeignKey(ForumCategory, on_delete=models.CASCADE, related_name='topics')
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='forum_topics')

    title = models.CharField(max_length=200)
    content = models.TextField()

    is_pinned = models.BooleanField(default=False)
    is_locked = models.BooleanField(default=False)

    views_count = models.IntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-is_pinned', '-updated_at']

    def __str__(self):
        return self.title

    @property
    def replies_count(self):
        return self.replies.count()

    @property
    def last_reply(self):
        return self.replies.order_by('-created_at').first()


class ForumReply(models.Model):
    topic = models.ForeignKey(ForumTopic, on_delete=models.CASCADE, related_name='replies')
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='forum_replies')
    content = models.TextField()

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['created_at']
        verbose_name_plural = 'Forum Replies'

    def __str__(self):
        return f"Reply by {self.author.username} on {self.topic.title}"

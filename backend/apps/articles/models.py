from django.db import models
from django.contrib.auth import get_user_model
from django.utils.text import slugify
User = get_user_model()
from apps.traditions.models import Category

class Article(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ]

    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='articles')
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name='articles')

    # Multilingual content
    title_en = models.CharField(max_length=200, blank=True)
    title_ru = models.CharField(max_length=200, blank=True)
    title_kz = models.CharField(max_length=200, blank=True)

    content_en = models.TextField(blank=True)
    content_ru = models.TextField(blank=True)
    content_kz = models.TextField(blank=True)

    # Media
    main_image = models.ImageField(upload_to='articles/', null=True, blank=True)
    images = models.JSONField(default=list, blank=True)

    # Status
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    rejection_reason = models.TextField(blank=True)

    # Stats
    views_count = models.IntegerField(default=0)

    # Moderation
    reviewed_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True,
                                    related_name='reviewed_articles')
    reviewed_at = models.DateTimeField(null=True, blank=True)

    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title_en or self.title_ru or self.title_kz or f"Article {self.id}"


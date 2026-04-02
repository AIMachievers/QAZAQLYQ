from django.db import models
from django.contrib.auth import get_user_model
from django.utils.text import slugify

User = get_user_model()


class Category(models.Model):
    name_en = models.CharField(max_length=100)
    name_ru = models.CharField(max_length=100)
    name_kz = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)
    icon = models.CharField(max_length=50, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name_plural = 'Categories'
        ordering = ['name_en']

    def __str__(self):
        return self.name_en

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name_en)
        super().save(*args, **kwargs)


class Tradition(models.Model):
    SEASON_CHOICES = [
        ('spring', 'Spring'),
        ('summer', 'Summer'),
        ('autumn', 'Autumn'),
        ('winter', 'Winter'),
        ('all', 'All Seasons'),
    ]

    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='traditions')

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ]

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )
    # Multilingual fields
    title_en = models.CharField(max_length=200)
    title_ru = models.CharField(max_length=200)
    title_kz = models.CharField(max_length=200)

    content_en = models.TextField()
    content_ru = models.TextField()
    content_kz = models.TextField()

    slug = models.SlugField(unique=True)

    # Media
    main_image = models.ImageField(upload_to='traditions/', null=True)
    images = models.JSONField(default=list, blank=True)  # List of image URLs
    video_url = models.URLField(blank=True, null=True)

    # Metadata
    season = models.CharField(max_length=20, choices=SEASON_CHOICES, default='all')
    popularity = models.IntegerField(default=0)
    views_count = models.IntegerField(default=0)

    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-popularity', '-created_at']

    def __str__(self):
        return self.title_en

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title_en)
        super().save(*args, **kwargs)


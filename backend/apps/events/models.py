from django.db import models
from django.contrib.auth import get_user_model
from django.utils.text import slugify
User = get_user_model()
class Event(models.Model):
    TYPE_CHOICES = [
        ('festival', 'Festival'),
        ('exhibition', 'Exhibition'),
        ('workshop', 'Workshop'),
        ('performance', 'Performance'),
        ('conference', 'Conference'),
    ]

    CITY_CHOICES = [
        ('almaty', 'Almaty'),
        ('astana', 'Astana'),
        ('shymkent', 'Shymkent'),
        ('taraz', 'Taraz'),
        ('karaganda', 'Karaganda'),
        ('aktobe', 'Aktobe'),
    ]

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
    # Basic info
    title_en = models.CharField(max_length=200)
    title_ru = models.CharField(max_length=200)
    title_kz = models.CharField(max_length=200)

    description_en = models.TextField()
    description_ru = models.TextField()
    description_kz = models.TextField()

    # Event details
    event_type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    date = models.DateField()
    time = models.TimeField()
    end_date = models.DateField(null=True, blank=True)

    # Location
    city = models.CharField(max_length=50, choices=CITY_CHOICES)
    location = models.CharField(max_length=200)
    address = models.TextField(blank=True)

    # Media
    main_image = models.URLField()
    images = models.JSONField(default=list)

    # Registration
    capacity = models.IntegerField(default=0)
    registered_users = models.ManyToManyField(User, related_name='registered_events', blank=True)

    # Metadata
    is_featured = models.BooleanField(default=False)
    created_by = models.ForeignKey(User, on_delete=models.CASCADE, related_name='created_events')

    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['date', 'time']

    def __str__(self):
        return self.title_en

    @property
    def attendees_count(self):
        return self.registered_users.count()

    @property
    def is_full(self):
        return self.capacity > 0 and self.attendees_count >= self.capacity


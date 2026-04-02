from django.contrib.auth.models import AbstractUser
from django.db import models
from django.core.exceptions import ValidationError


class User(AbstractUser):
    """
    Расширенная модель пользователя с поддержкой ролей и статусов
    """

    # Роли
    ROLE_CHOICES = [
        ('user', 'User'),
        ('moderator', 'Moderator'),
        ('admin', 'Admin'),
        ('super_admin', 'Super Admin'),
    ]

    # Статусы регистрации
    STATUS_CHOICES = [
        ('pending', 'Pending'),  # Новый пользователь, ждет одобрения
        ('approved', 'Approved'),  # Одобрен админом
        ('rejected', 'Rejected'),  # Отклонен
        ('suspended', 'Suspended'),  # Временно заблокирован
    ]

    email = models.EmailField(unique=True)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='user')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')

    # Дополнительная информация
    avatar = models.ImageField(upload_to='avatars/', null=True, blank=True)
    bio = models.TextField(blank=True)
    preferred_language = models.CharField(max_length=5, default='en')

    # Даты
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    approved_at = models.DateTimeField(null=True, blank=True)
    approved_by = models.ForeignKey(
        'self',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='approved_users'
    )

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.username} ({self.get_role_display()})"

    def save(self, *args, **kwargs):
        # Автоматическая установка роли для @qazaqlyq.kz email
        if self.email.endswith('@qazaqlyq.kz') and self.role == 'user':
            self.role = 'moderator'
            self.status = 'approved'  # Модераторы автоматически approved

        # Админы и модераторы всегда approved
        if self.role in ['admin', 'super_admin', 'moderator']:
            self.status = 'approved'

        super().save(*args, **kwargs)

    def clean(self):
        """Валидация: модераторы должны иметь email @qazaqlyq.kz"""
        if self.role in ['moderator', 'admin', 'super_admin']:
            if not self.email.endswith('@qazaqlyq.kz'):
                raise ValidationError({
                    'email': 'Moderators and admins must have @qazaqlyq.kz email'
                })

    @property
    def is_moderator(self):
        return self.role in ['moderator', 'admin', 'super_admin']

    @property
    def is_admin(self):
        return self.role in ['admin', 'super_admin']

    @property
    def is_super_admin(self):
        return self.role == 'super_admin'

    @property
    def is_approved(self):
        return self.status == 'approved'

    def can_approve_users(self):
        """Может ли пользователь одобрять регистрации"""
        return self.role in ['admin', 'super_admin']

    def can_moderate_content(self):
        """Может ли пользователь модерировать контент (статьи)"""
        return self.role in ['moderator', 'admin', 'super_admin']

    def can_create_traditions(self):
        """Может ли создавать традиции"""
        return self.role in ['moderator', 'admin', 'super_admin']

    def can_create_events(self):
        """Может ли создавать события"""
        return self.role in ['moderator', 'admin', 'super_admin']

    def can_manage_moderators(self):
        """Может ли пользователь управлять модераторами"""
        return self.role == 'super_admin'
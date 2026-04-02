from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework import permissions
from drf_yasg.views import get_schema_view
from drf_yasg import openapi
from django.urls import path
from apps.ai_assistant.views import groq_chat

schema_view = get_schema_view(
    openapi.Info(
        title="Qazaqlyq API",
        default_version='v1',
        description="API для платформы Qazaqlyq",
    ),
    public=True,
    permission_classes=[permissions.AllowAny],
)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('apps.users.urls')),
    path('api/traditions/', include('apps.traditions.urls')),
    path('api/articles/', include('apps.articles.urls')),
    path('api/events/', include('apps.events.urls')),
    path('api/social/', include('apps.social.urls')),
    path('admin/', admin.site.urls),
    path('api/ai/', include('apps.ai_assistant.urls')),
    path('api/ai/chat/', groq_chat, name='groq_chat'),
    path('api/notifications/', include('apps.notifications.urls')),
    # Swagger
    path('swagger/', schema_view.with_ui('swagger', cache_timeout=0)),
    path('redoc/', schema_view.with_ui('redoc', cache_timeout=0)),
    path('api/forum/', include('apps.forum.urls')),
# backend/urls.py
    path('api/achievements/', include('apps.achievements.urls')),

]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
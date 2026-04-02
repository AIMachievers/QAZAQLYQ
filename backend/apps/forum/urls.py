
# backend/apps/forum/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ForumCategoryViewSet, ForumTopicViewSet

router = DefaultRouter()
router.register(r'categories', ForumCategoryViewSet)
router.register(r'topics', ForumTopicViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
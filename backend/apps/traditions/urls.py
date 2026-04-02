from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CategoryViewSet, TraditionViewSet

from rest_framework.routers import DefaultRouter
from .views import TraditionViewSet

router = DefaultRouter()
router.register(r'traditions', TraditionViewSet, basename='tradition')

urlpatterns = [
    path('', include(router.urls)),
]
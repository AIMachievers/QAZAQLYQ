
from django.urls import path
from . import views

urlpatterns = [
    path('like/', views.toggle_like, name='toggle_like'),
    path('bookmark/', views.toggle_bookmark, name='toggle_bookmark'),
    path('comments/', views.get_comments, name='get_comments'),
    path('comments/add/', views.add_comment, name='add_comment'),
]


from django.urls import path
from .views import groq_chat

urlpatterns = [
    path('chat/', groq_chat, name='groq_chat'),
]

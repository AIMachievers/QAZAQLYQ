from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    QuizCategoryViewSet, QuizViewSet, QuizAttemptViewSet,
    leaderboard, my_rank
)

router = DefaultRouter()
router.register(r'categories', QuizCategoryViewSet)
router.register(r'quizzes', QuizViewSet)
router.register(r'quiz-attempts', QuizAttemptViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('leaderboard/', leaderboard, name='leaderboard'),
    path('my-rank/', my_rank, name='my_rank'),
]
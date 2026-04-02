from rest_framework import viewsets, status
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Avg, Count, Sum, Max
from django.utils import timezone
from datetime import timedelta
from .models import (
    QuizCategory, Quiz, QuizQuestion, QuizAttempt,
    UserAchievement, UserStats, Leaderboard
)
from .serializers import (
    QuizCategorySerializer, QuizListSerializer, QuizDetailSerializer,
    QuizAttemptSerializer, QuizAttemptCreateSerializer,
    UserAchievementSerializer, UserStatsSerializer, LeaderboardSerializer
)


class QuizCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """Категории квизов"""
    queryset = QuizCategory.objects.all()
    serializer_class = QuizCategorySerializer


class QuizViewSet(viewsets.ReadOnlyModelViewSet):
    """Квизы"""
    queryset = Quiz.objects.filter(is_active=True)

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return QuizDetailSerializer
        return QuizListSerializer

    @action(detail=False, methods=['get'])
    def by_category(self, request):
        """Получить квизы по категории"""
        category_id = request.query_params.get('category')
        if category_id:
            quizzes = self.queryset.filter(category_id=category_id)
        else:
            quizzes = self.queryset

        serializer = self.get_serializer(quizzes, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def by_difficulty(self, request):
        """Получить квизы по сложности"""
        difficulty = request.query_params.get('difficulty')
        if difficulty:
            quizzes = self.queryset.filter(difficulty=difficulty)
            serializer = self.get_serializer(quizzes, many=True)
            return Response(serializer.data)
        return Response({'error': 'Difficulty parameter required'}, status=400)


class QuizAttemptViewSet(viewsets.ModelViewSet):
    """Попытки прохождения квизов"""
    serializer_class = QuizAttemptSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return QuizAttempt.objects.filter(user=self.request.user)

    def get_serializer_class(self):
        if self.action == 'create':
            return QuizAttemptCreateSerializer
        return QuizAttemptSerializer

    def perform_create(self, serializer):
        attempt = serializer.save(user=self.request.user)

        # Обновляем статистику
        stats, created = UserStats.objects.get_or_create(user=self.request.user)
        stats.update_stats()

        # Проверяем достижения
        self.check_achievements(self.request.user, attempt)

        # Обновляем рейтинг
        self.update_leaderboards(self.request.user)

    def check_achievements(self, user, attempt):
        """Проверка и выдача достижений"""
        achievements_to_grant = []

        # Первый квиз
        if QuizAttempt.objects.filter(user=user).count() == 1:
            achievements_to_grant.append({
                'achievement_type': 'first_quiz',
                'title_en': '🎯 First Steps',
                'title_ru': '🎯 Первые шаги',
                'title_kz': '🎯 Алғашқы қадамдар',
                'description_en': 'Completed your first quiz!',
                'description_ru': 'Прошли первую викторину!',
                'description_kz': 'Алғашқы викторинаны аяқтадыңыз!',
                'icon': '🎯',
                'points': 50
            })

        # Идеальный результат
        if attempt.percentage == 100.0:
            perfect_count = QuizAttempt.objects.filter(user=user, percentage=100.0).count()

            if perfect_count == 1:
                achievements_to_grant.append({
                    'achievement_type': 'perfect_score',
                    'title_en': '💯 Perfect Score',
                    'title_ru': '💯 Идеальный результат',
                    'title_kz': '💯 Мінсіз нәтиже',
                    'description_en': 'Got 100% on a quiz!',
                    'description_ru': 'Получили 100% в викторине!',
                    'description_kz': 'Викторинада 100% алдыңыз!',
                    'icon': '💯',
                    'points': 100
                })

            if perfect_count == 5:
                achievements_to_grant.append({
                    'achievement_type': 'perfectionist_5',
                    'title_en': '🏆 Perfectionist',
                    'title_ru': '🏆 Перфекционист',
                    'title_kz': '🏆 Перфекционист',
                    'description_en': '5 perfect scores!',
                    'description_ru': '5 идеальных результатов!',
                    'description_kz': '5 мінсіз нәтиже!',
                    'icon': '🏆',
                    'points': 250
                })

            if perfect_count == 10:
                achievements_to_grant.append({
                    'achievement_type': 'perfectionist_10',
                    'title_en': '👑 Master Perfectionist',
                    'title_ru': '👑 Мастер перфекционист',
                    'title_kz': '👑 Перфекционист шебері',
                    'description_en': '10 perfect scores!',
                    'description_ru': '10 идеальных результатов!',
                    'description_kz': '10 мінсіз нәтиже!',
                    'icon': '👑',
                    'points': 500
                })

        # Быстрое прохождение
        if attempt.time_taken < 60:  # Меньше минуты
            achievements_to_grant.append({
                'achievement_type': 'speed_demon',
                'title_en': '⚡ Speed Demon',
                'title_ru': '⚡ Молния',
                'title_kz': '⚡ Найзағай',
                'description_en': 'Completed a quiz in under 1 minute!',
                'description_ru': 'Прошли викторину меньше чем за минуту!',
                'description_kz': 'Викторинаны 1 минуттан аз уақытта аяқтадыңыз!',
                'icon': '⚡',
                'points': 150
            })

        # Количество квизов
        total_quizzes = QuizAttempt.objects.filter(user=user).count()

        if total_quizzes == 10:
            achievements_to_grant.append({
                'achievement_type': 'quiz_master_10',
                'title_en': '⭐ Quiz Enthusiast',
                'title_ru': '⭐ Любитель викторин',
                'title_kz': '⭐ Викторина әуесқойы',
                'description_en': 'Completed 10 quizzes!',
                'description_ru': 'Прошли 10 викторин!',
                'description_kz': '10 викторина аяқтадыңыз!',
                'icon': '⭐',
                'points': 200
            })

        if total_quizzes == 25:
            achievements_to_grant.append({
                'achievement_type': 'quiz_master_25',
                'title_en': '🌟 Quiz Master',
                'title_ru': '🌟 Мастер викторин',
                'title_kz': '🌟 Викторина шебері',
                'description_en': 'Completed 25 quizzes!',
                'description_ru': 'Прошли 25 викторин!',
                'description_kz': '25 викторина аяқтадыңыз!',
                'icon': '🌟',
                'points': 500
            })

        if total_quizzes == 50:
            achievements_to_grant.append({
                'achievement_type': 'quiz_master_50',
                'title_en': '💎 Culture Expert',
                'title_ru': '💎 Эксперт культуры',
                'title_kz': '💎 Мәдениет сарапшысы',
                'description_en': 'Completed 50 quizzes!',
                'description_ru': 'Прошли 50 викторин!',
                'description_kz': '50 викторина аяқтадыңыз!',
                'icon': '💎',
                'points': 1000
            })

        # Создаем достижения
        for achievement_data in achievements_to_grant:
            UserAchievement.objects.get_or_create(
                user=user,
                achievement_type=achievement_data['achievement_type'],
                defaults=achievement_data
            )

    def update_leaderboards(self, user):
        """Обновление рейтингов"""
        stats = UserStats.objects.get(user=user)

        # All time
        Leaderboard.objects.update_or_create(
            user=user,
            period='all_time',
            defaults={
                'points': stats.total_points,
                'quizzes_completed': stats.total_quizzes,
                'average_score': stats.average_score,
            }
        )

        # Monthly
        monthly_attempts = QuizAttempt.objects.filter(
            user=user,
            completed_at__gte=timezone.now() - timedelta(days=30)
        )
        if monthly_attempts.exists():
            monthly_points = sum(a.points_earned for a in monthly_attempts)
            monthly_avg = monthly_attempts.aggregate(Avg('percentage'))['percentage__avg']

            Leaderboard.objects.update_or_create(
                user=user,
                period='monthly',
                defaults={
                    'points': monthly_points,
                    'quizzes_completed': monthly_attempts.count(),
                    'average_score': monthly_avg or 0,
                }
            )

        # Weekly
        weekly_attempts = QuizAttempt.objects.filter(
            user=user,
            completed_at__gte=timezone.now() - timedelta(days=7)
        )
        if weekly_attempts.exists():
            weekly_points = sum(a.points_earned for a in weekly_attempts)
            weekly_avg = weekly_attempts.aggregate(Avg('percentage'))['percentage__avg']

            Leaderboard.objects.update_or_create(
                user=user,
                period='weekly',
                defaults={
                    'points': weekly_points,
                    'quizzes_completed': weekly_attempts.count(),
                    'average_score': weekly_avg or 0,
                }
            )

        # Пересчитываем ранги
        for period in ['all_time', 'monthly', 'weekly']:
            self.recalculate_ranks(period)

    def recalculate_ranks(self, period):
        """Пересчет рангов"""
        entries = Leaderboard.objects.filter(period=period).order_by('-points', '-average_score')
        for rank, entry in enumerate(entries, start=1):
            entry.rank = rank
            entry.save(update_fields=['rank'])

    @action(detail=False, methods=['get'])
    def my_stats(self, request):
        """Статистика текущего пользователя"""
        stats, created = UserStats.objects.get_or_create(user=request.user)
        if not created:
            stats.update_stats()

        serializer = UserStatsSerializer(stats)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def my_achievements(self, request):
        """Достижения текущего пользователя"""
        achievements = UserAchievement.objects.filter(user=request.user)
        serializer = UserAchievementSerializer(achievements, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def recent_attempts(self, request):
        """Последние попытки"""
        limit = int(request.query_params.get('limit', 10))
        attempts = QuizAttempt.objects.filter(user=request.user).order_by('-completed_at')[:limit]
        serializer = QuizAttemptSerializer(attempts, many=True)
        return Response(serializer.data)


@api_view(['GET'])
def leaderboard(request):
    """Глобальный рейтинг"""
    period = request.GET.get('period', 'all_time')
    limit = int(request.GET.get('limit', 100))

    entries = Leaderboard.objects.filter(period=period).select_related('user')[:limit]
    serializer = LeaderboardSerializer(entries, many=True)

    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_rank(request):
    """Место пользователя в рейтинге"""
    period = request.GET.get('period', 'all_time')

    try:
        entry = Leaderboard.objects.get(user=request.user, period=period)
        serializer = LeaderboardSerializer(entry)
        return Response(serializer.data)
    except Leaderboard.DoesNotExist:
        return Response({'rank': None, 'message': 'Not ranked yet'})

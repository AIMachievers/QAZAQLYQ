from rest_framework import serializers
from .models import (
    QuizCategory, Quiz, QuizQuestion, QuizAttempt,
    UserAchievement, UserStats, Leaderboard
)
from apps.users.serializers import UserSerializer


class QuizCategorySerializer(serializers.ModelSerializer):
    quizzes_count = serializers.SerializerMethodField()

    class Meta:
        model = QuizCategory
        fields = '__all__'

    def get_quizzes_count(self, obj):
        return obj.quizzes.filter(is_active=True).count()


class QuizQuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuizQuestion
        fields = '__all__'


class QuizListSerializer(serializers.ModelSerializer):
    """Для списка квизов (без вопросов)"""
    category = QuizCategorySerializer(read_only=True)
    questions_count = serializers.ReadOnlyField()
    user_best_score = serializers.SerializerMethodField()
    user_attempts_count = serializers.SerializerMethodField()
    user_last_attempt = serializers.SerializerMethodField()

    class Meta:
        model = Quiz
        fields = [
            'id', 'category', 'slug',
            'title_en', 'title_ru', 'title_kz',
            'description_en', 'description_ru', 'description_kz',
            'difficulty', 'time_limit', 'questions_count',
            'user_best_score', 'user_attempts_count', 'user_last_attempt',
            'is_active', 'created_at'
        ]

    def get_user_best_score(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            best = QuizAttempt.objects.filter(
                user=request.user,
                quiz=obj
            ).order_by('-percentage').first()
            return best.percentage if best else None
        return None

    def get_user_attempts_count(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return QuizAttempt.objects.filter(user=request.user, quiz=obj).count()
        return 0

    def get_user_last_attempt(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            last = QuizAttempt.objects.filter(
                user=request.user,
                quiz=obj
            ).order_by('-completed_at').first()
            if last:
                return {
                    'percentage': last.percentage,
                    'completed_at': last.completed_at,
                }
        return None


class QuizDetailSerializer(serializers.ModelSerializer):
    """Для детального просмотра (с вопросами)"""
    category = QuizCategorySerializer(read_only=True)
    questions = QuizQuestionSerializer(many=True, read_only=True)
    questions_count = serializers.ReadOnlyField()

    class Meta:
        model = Quiz
        fields = [
            'id', 'category', 'slug',
            'title_en', 'title_ru', 'title_kz',
            'description_en', 'description_ru', 'description_kz',
            'difficulty', 'time_limit',
            'questions', 'questions_count',
            'is_active', 'created_at'
        ]


class QuizAttemptSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    quiz = QuizListSerializer(read_only=True)

    class Meta:
        model = QuizAttempt
        fields = '__all__'
        read_only_fields = ['user', 'completed_at']


class QuizAttemptCreateSerializer(serializers.ModelSerializer):
    """Для создания попытки"""
    quiz_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = QuizAttempt
        fields = [
            'quiz_id', 'score', 'total_questions', 'correct_answers',
            'percentage', 'time_taken', 'answers'
        ]

    def create(self, validated_data):
        quiz_id = validated_data.pop('quiz_id')
        quiz = Quiz.objects.get(id=quiz_id)

        # Рассчитываем очки
        points_earned = validated_data['correct_answers'] * 10
        if validated_data['percentage'] == 100.0:
            points_earned += 50  # Бонус за идеальный результат

        validated_data['points_earned'] = points_earned
        validated_data['quiz'] = quiz

        return super().create(validated_data)


class UserAchievementSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserAchievement
        fields = '__all__'
        read_only_fields = ['user', 'earned_at']


class UserStatsSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    rank = serializers.SerializerMethodField()
    next_level_points = serializers.SerializerMethodField()
    progress_to_next_level = serializers.SerializerMethodField()

    class Meta:
        model = UserStats
        fields = '__all__'
        read_only_fields = ['user', 'updated_at']

    def get_rank(self, obj):
        try:
            leaderboard = Leaderboard.objects.get(user=obj.user, period='all_time')
            return leaderboard.rank
        except Leaderboard.DoesNotExist:
            return None

    def get_next_level_points(self, obj):
        level_thresholds = [0, 100, 300, 600, 1000, 1500, 2500, 4000, 6000, 9000]
        current_level = obj.level
        if current_level >= 10:
            return None
        return level_thresholds[current_level]

    def get_progress_to_next_level(self, obj):
        level_thresholds = [0, 100, 300, 600, 1000, 1500, 2500, 4000, 6000, 9000]
        current_level = obj.level
        if current_level >= 10:
            return 100

        current_threshold = level_thresholds[current_level - 1]
        next_threshold = level_thresholds[current_level]
        points_in_level = obj.total_points - current_threshold
        points_needed = next_threshold - current_threshold

        return (points_in_level / points_needed) * 100


class LeaderboardSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Leaderboard
        fields = '__all__'
        read_only_fields = ['updated_at']

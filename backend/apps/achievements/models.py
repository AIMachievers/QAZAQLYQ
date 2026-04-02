from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()


class QuizCategory(models.Model):
    """Категории квизов"""
    name_en = models.CharField(max_length=100)
    name_ru = models.CharField(max_length=100)
    name_kz = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)
    icon = models.CharField(max_length=10, default='📚')
    description_en = models.TextField(blank=True)
    description_ru = models.TextField(blank=True)
    description_kz = models.TextField(blank=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'name_en']
        verbose_name_plural = 'Quiz Categories'

    def __str__(self):
        return self.name_en


class Quiz(models.Model):
    """Сами квизы"""
    DIFFICULTY_CHOICES = [
        ('easy', 'Easy'),
        ('medium', 'Medium'),
        ('hard', 'Hard'),
    ]

    category = models.ForeignKey(QuizCategory, on_delete=models.CASCADE, related_name='quizzes')

    title_en = models.CharField(max_length=200)
    title_ru = models.CharField(max_length=200)
    title_kz = models.CharField(max_length=200)

    description_en = models.TextField()
    description_ru = models.TextField()
    description_kz = models.TextField()

    slug = models.SlugField(unique=True)
    difficulty = models.CharField(max_length=10, choices=DIFFICULTY_CHOICES)
    time_limit = models.IntegerField(help_text='Time limit in seconds')

    # Метаданные
    is_active = models.BooleanField(default=True)
    order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['category', 'order', 'title_en']
        verbose_name_plural = 'Quizzes'

    def __str__(self):
        return f"{self.title_en} ({self.difficulty})"

    @property
    def questions_count(self):
        return self.questions.count()


class QuizQuestion(models.Model):
    """Вопросы квиза"""
    quiz = models.ForeignKey(Quiz, on_delete=models.CASCADE, related_name='questions')

    question_en = models.TextField()
    question_ru = models.TextField()
    question_kz = models.TextField()

    # Варианты ответов (JSON array)
    options_en = models.JSONField()  # ["Answer 1", "Answer 2", ...]
    options_ru = models.JSONField()
    options_kz = models.JSONField()

    correct_answer = models.IntegerField(help_text='Index of correct answer (0-based)')

    explanation_en = models.TextField()
    explanation_ru = models.TextField()
    explanation_kz = models.TextField()

    order = models.IntegerField(default=0)
    points = models.IntegerField(default=10, help_text='Points for correct answer')

    class Meta:
        ordering = ['quiz', 'order']

    def __str__(self):
        return f"Q{self.order}: {self.question_en[:50]}"


class QuizAttempt(models.Model):
    """Попытки прохождения квиза"""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='quiz_attempts')
    quiz = models.ForeignKey(Quiz, on_delete=models.CASCADE, related_name='attempts')

    score = models.IntegerField()
    total_questions = models.IntegerField()
    correct_answers = models.IntegerField()
    percentage = models.FloatField()

    time_taken = models.IntegerField(help_text='Time in seconds')
    points_earned = models.IntegerField(default=0)

    # Детали ответов (JSON)
    answers = models.JSONField(default=dict, help_text='User answers: {question_id: answer_index}')

    completed_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-completed_at']
        indexes = [
            models.Index(fields=['user', '-percentage']),
            models.Index(fields=['quiz', '-percentage']),
        ]

    def __str__(self):
        return f"{self.user.username} - {self.quiz.title_en}: {self.percentage}%"

    @property
    def is_perfect(self):
        return self.percentage == 100.0


class UserAchievement(models.Model):
    """Достижения пользователей"""
    ACHIEVEMENT_TYPES = [
        ('first_quiz', 'First Quiz'),
        ('perfect_score', 'Perfect Score'),
        ('speed_demon', 'Speed Demon'),
        ('quiz_master_10', 'Quiz Master - 10 quizzes'),
        ('quiz_master_25', 'Quiz Master - 25 quizzes'),
        ('quiz_master_50', 'Quiz Master - 50 quizzes'),
        ('perfectionist_5', 'Perfectionist - 5 perfect scores'),
        ('perfectionist_10', 'Perfectionist - 10 perfect scores'),
        ('culture_expert', 'Culture Expert'),
        ('category_master', 'Category Master'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='achievements')
    achievement_type = models.CharField(max_length=50, choices=ACHIEVEMENT_TYPES)

    title_en = models.CharField(max_length=100)
    title_ru = models.CharField(max_length=100)
    title_kz = models.CharField(max_length=100)

    description_en = models.TextField()
    description_ru = models.TextField()
    description_kz = models.TextField()

    icon = models.CharField(max_length=10)
    points = models.IntegerField(default=0)

    earned_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['user', 'achievement_type']
        ordering = ['-earned_at']

    def __str__(self):
        return f"{self.user.username} - {self.title_en}"


class UserStats(models.Model):
    """Общая статистика пользователя"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='quiz_stats')

    # Квизы
    total_quizzes = models.IntegerField(default=0)
    total_correct_answers = models.IntegerField(default=0)
    total_questions_answered = models.IntegerField(default=0)
    average_score = models.FloatField(default=0.0)
    best_score = models.FloatField(default=0.0)
    perfect_scores = models.IntegerField(default=0)

    # Очки и уровень
    total_points = models.IntegerField(default=0)
    level = models.IntegerField(default=1)

    # Время
    total_time_spent = models.IntegerField(default=0, help_text='Total seconds spent on quizzes')
    average_time_per_quiz = models.IntegerField(default=0)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username} Stats - Level {self.level}"

    def calculate_level(self):
        """Рассчитать уровень на основе очков"""
        points = self.total_points
        if points < 100:
            return 1
        elif points < 300:
            return 2
        elif points < 600:
            return 3
        elif points < 1000:
            return 4
        elif points < 1500:
            return 5
        elif points < 2500:
            return 6
        elif points < 4000:
            return 7
        elif points < 6000:
            return 8
        elif points < 9000:
            return 9
        else:
            return 10

    def update_stats(self):
        """Обновить всю статистику"""
        attempts = QuizAttempt.objects.filter(user=self.user)

        self.total_quizzes = attempts.count()
        self.total_correct_answers = sum(a.correct_answers for a in attempts)
        self.total_questions_answered = sum(a.total_questions for a in attempts)

        if self.total_questions_answered > 0:
            self.average_score = (self.total_correct_answers / self.total_questions_answered) * 100

        self.best_score = max([a.percentage for a in attempts], default=0.0)
        self.perfect_scores = attempts.filter(percentage=100.0).count()

        self.total_points = sum(a.points_earned for a in attempts)
        self.level = self.calculate_level()

        self.total_time_spent = sum(a.time_taken for a in attempts)
        if self.total_quizzes > 0:
            self.average_time_per_quiz = self.total_time_spent // self.total_quizzes

        self.save()


class Leaderboard(models.Model):
    """Глобальный рейтинг"""
    PERIOD_CHOICES = [
        ('all_time', 'All Time'),
        ('monthly', 'This Month'),
        ('weekly', 'This Week'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    period = models.CharField(max_length=20, choices=PERIOD_CHOICES)
    rank = models.IntegerField()
    points = models.IntegerField()
    quizzes_completed = models.IntegerField()
    average_score = models.FloatField()
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ['user', 'period']
        ordering = ['period', 'rank']
        indexes = [
            models.Index(fields=['period', 'rank']),
        ]

    def __str__(self):
        return f"#{self.rank} {self.user.username} ({self.period})"

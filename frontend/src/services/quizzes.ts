import { api } from './api';

export interface QuizResult {
    id: number;
    quiz_id: string;
    quiz_title: string;
    score: number;
    total_questions: number;
    percentage: number;
    time_taken: number;
    completed_at: string;
}

export interface UserStats {
    total_quizzes: number;
    total_correct_answers: number;
    total_questions_answered: number;
    average_score: number;
    best_score: number;
    perfect_scores: number;
    total_points: number;
    level: number;
}

export interface Achievement {
    id: number;
    achievement_type: string;
    title_en: string;
    title_ru: string;
    title_kz: string;
    description_en: string;
    description_ru: string;
    description_kz: string;
    icon: string;
    earned_at: string;
}

export interface LeaderboardEntry {
    id: number;
    user: {
        id: number;
        username: string;
        avatar?: string;
    };
    rank: number;
    points: number;
    quizzes_completed: number;
    average_score: number;
}

export const quizService = {
    /**
     * Сохранить результат квиза
     */
    async saveResult(data: {
        quiz_id: string;
        quiz_title: string;
        score: number;
        total_questions: number;
        percentage: number;
        time_taken: number;
    }): Promise<QuizResult> {
        const response = await api.post('/achievements/quiz-results/', data);
        return response.data;
    },

    /**
     * Получить статистику пользователя
     */
    async getMyStats(): Promise<UserStats> {
        const response = await api.get('/achievements/quiz-results/my_stats/');
        return response.data;
    },

    /**
     * Получить историю результатов
     */
    async getMyResults(): Promise<QuizResult[]> {
        const response = await api.get('/achievements/quiz-results/');
        return response.data.results;
    },

    /**
     * Получить достижения пользователя
     */
    async getMyAchievements(): Promise<Achievement[]> {
        const response = await api.get('/achievements/quiz-results/my_achievements/');
        return response.data;
    },

    /**
     * Получить глобальный рейтинг
     */
    async getLeaderboard(period: 'all_time' | 'monthly' | 'weekly' = 'all_time'): Promise<LeaderboardEntry[]> {
        const response = await api.get(`/achievements/leaderboard/?period=${period}`);
        return response.data;
    },

    /**
     * Получить свое место в рейтинге
     */
    async getMyRank(period: 'all_time' | 'monthly' | 'weekly' = 'all_time'): Promise<LeaderboardEntry | null> {
        try {
            const response = await api.get(`/achievements/my-rank/?period=${period}`);
            return response.data;
        } catch (error) {
            return null;
        }
    },
};

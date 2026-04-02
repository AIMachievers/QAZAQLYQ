import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
<<<<<<< HEAD
import { Progress } from '../ui/progress';
import {
    Trophy, Clock, ArrowRight, CheckCircle, XCircle,
    Award, Target, Zap, Star, Crown, TrendingUp
} from 'lucide-react';
=======
import { Trophy, Clock, ArrowRight, CheckCircle, XCircle } from 'lucide-react';
>>>>>>> fix-old-commit
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
<<<<<<< HEAD
import { api } from '@/services/api';

export default function QuizPage() {
    const { t, i18n } = useTranslation();
    const { isAuthenticated } = useAuthStore();
    const queryClient = useQueryClient();
    const currentLang = i18n.language as 'en' | 'ru' | 'kz';

    const [selectedQuiz, setSelectedQuiz] = useState<any>(null);
=======

interface QuizQuestion {
    id: number;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
}

interface Quiz {
    id: number;
    title: string;
    description: string;
    difficulty: 'easy' | 'medium' | 'hard';
    questions: QuizQuestion[];
    timeLimit: number;
    category: string;
}

const QUIZ_DATA: Quiz[] = [
    {
        id: 1,
        title: 'Nauryz Traditions',
        description: 'Test your knowledge about the Kazakh New Year celebration',
        difficulty: 'easy',
        timeLimit: 300,
        category: 'Celebrations',
        questions: [
            {
                id: 1,
                question: 'When is Nauryz celebrated?',
                options: ['March 21', 'January 1', 'December 31', 'April 15'],
                correctAnswer: 0,
                explanation: 'Nauryz is celebrated on March 21, marking the spring equinox.'
            },
            {
                id: 2,
                question: 'What is the traditional dish of Nauryz?',
                options: ['Beshbarmak', 'Nauryz kozhe', 'Plov', 'Baursak'],
                correctAnswer: 1,
                explanation: 'Nauryz kozhe is a special ritual dish prepared during Nauryz celebration.'
            },
            {
                id: 3,
                question: 'How many days is Nauryz traditionally celebrated?',
                options: ['1 day', '3 days', '7 days', '14 days'],
                correctAnswer: 1,
                explanation: 'Nauryz is traditionally celebrated for 3 days.'
            },
            {
                id: 4,
                question: 'What does Nauryz symbolize?',
                options: ['Harvest', 'New beginning and renewal', 'Winter solstice', 'Independence'],
                correctAnswer: 1,
                explanation: 'Nauryz symbolizes new beginnings, renewal, and the awakening of nature.'
            },
            {
                id: 5,
                question: 'What traditional game is played during Nauryz?',
                options: ['Chess', 'Kokpar', 'Poker', 'Basketball'],
                correctAnswer: 1,
                explanation: 'Kokpar, a traditional horseback game, is popular during Nauryz celebrations.'
            }
        ]
    },
    {
        id: 2,
        title: 'National Cuisine',
        description: 'How well do you know traditional Kazakh dishes?',
        difficulty: 'medium',
        timeLimit: 400,
        category: 'Cuisine',
        questions: [
            {
                id: 1,
                question: 'What does "Beshbarmak" mean?',
                options: ['Five fingers', 'Delicious food', 'Horse meat', 'Traditional dish'],
                correctAnswer: 0,
                explanation: 'Beshbarmak literally means "five fingers" because it was traditionally eaten with hands.'
            },
            {
                id: 2,
                question: 'What is the main ingredient in traditional Baursak?',
                options: ['Rice', 'Dough', 'Meat', 'Vegetables'],
                correctAnswer: 1,
                explanation: 'Baursak is made from fried dough and is a popular treat at celebrations.'
            },
            {
                id: 3,
                question: 'What drink is traditionally served with meals?',
                options: ['Tea', 'Coffee', 'Kumis', 'Juice'],
                correctAnswer: 2,
                explanation: 'Kumis (fermented mare\'s milk) is a traditional Kazakh drink often served with meals.'
            }
        ]
    },
    {
        id: 3,
        title: 'Traditional Instruments',
        description: 'Learn about Kazakh musical heritage',
        difficulty: 'hard',
        timeLimit: 600,
        category: 'Music',
        questions: [
            {
                id: 1,
                question: 'What type of instrument is Kobyz?',
                options: ['String', 'Wind', 'Percussion', 'Electronic'],
                correctAnswer: 0,
                explanation: 'Kobyz is an ancient Kazakh string instrument with rich spiritual significance.'
            },
            {
                id: 2,
                question: 'How many strings does a traditional Dombra have?',
                options: ['1', '2', '4', '6'],
                correctAnswer: 1,
                explanation: 'Dombra is a two-stringed lute that is the symbol of Kazakh music.'
            }
        ]
    }
];

export default function QuizPage() {
    const { t } = useTranslation();
    const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
>>>>>>> fix-old-commit
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [correctAnswers, setCorrectAnswers] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [answered, setAnswered] = useState(false);
    const [timeLeft, setTimeLeft] = useState(0);
    const [quizStarted, setQuizStarted] = useState(false);
<<<<<<< HEAD
    const [startTime, setStartTime] = useState(0);
    const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});

    // Получаем квизы
    const { data: quizzes, isLoading } = useQuery({
        queryKey: ['quizzes'],
        queryFn: async () => {
            const res = await api.get('/achievements/quizzes/');
            return res.data.results;
        },
    });

    // Статистика пользователя
    const { data: userStats } = useQuery({
        queryKey: ['user-quiz-stats'],
        queryFn: async () => {
            const res = await api.get('/achievements/quiz-attempts/my_stats/');
            return res.data;
        },
        enabled: isAuthenticated,
    });

    // Достижения
    const { data: achievements } = useQuery({
        queryKey: ['my-achievements'],
        queryFn: async () => {
            const res = await api.get('/achievements/quiz-attempts/my_achievements/');
            return res.data;
        },
        enabled: isAuthenticated,
    });

    // Рейтинг
    const { data: leaderboard } = useQuery({
        queryKey: ['leaderboard'],
        queryFn: async () => {
            const res = await api.get('/achievements/leaderboard/?period=all_time&limit=10');
            return res.data;
        },
    });

    // Сохранение результата
    const saveResultMutation = useMutation({
        mutationFn: async (data: any) => {
            const res = await api.post('/achievements/quiz-attempts/', data);
            return res.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user-quiz-stats'] });
            queryClient.invalidateQueries({ queryKey: ['my-achievements'] });
            queryClient.invalidateQueries({ queryKey: ['leaderboard'] });
            queryClient.invalidateQueries({ queryKey: ['quizzes'] });
        },
    });
=======
>>>>>>> fix-old-commit

    // Таймер
    useEffect(() => {
        if (quizStarted && timeLeft > 0 && !showResult) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else if (timeLeft === 0 && quizStarted && !showResult) {
            handleFinishQuiz();
        }
    }, [timeLeft, quizStarted, showResult]);

<<<<<<< HEAD
    const startQuiz = (quiz: any) => {
        if (!isAuthenticated) {
            toast.error(t('quiz.loginRequired') || 'Please login to take quizzes');
            return;
        }
=======
    const startQuiz = (quiz: Quiz) => {
>>>>>>> fix-old-commit
        setSelectedQuiz(quiz);
        setCurrentQuestion(0);
        setScore(0);
        setCorrectAnswers(0);
        setShowResult(false);
        setQuizStarted(true);
<<<<<<< HEAD
        setTimeLeft(quiz.time_limit);
        setStartTime(Date.now());
        setUserAnswers({});
=======
        setTimeLeft(quiz.timeLimit);
>>>>>>> fix-old-commit
    };

    const handleAnswerSelect = (answerIndex: number) => {
        if (answered) return;

        setSelectedAnswer(answerIndex);
        setAnswered(true);

        const question = selectedQuiz.questions[currentQuestion];
        const isCorrect = answerIndex === question.correct_answer;

        // Сохраняем ответ
        setUserAnswers(prev => ({
            ...prev,
            [question.id]: answerIndex
        }));

        if (isCorrect) {
            setScore(score + question.points);
            setCorrectAnswers(correctAnswers + 1);
            toast.success('Correct! 🎉');
        } else {
            toast.error('Incorrect. Try the next one!');
        }
    };

    const handleNextQuestion = () => {
        if (currentQuestion < selectedQuiz.questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedAnswer(null);
            setAnswered(false);
        } else {
            handleFinishQuiz();
        }
    };

    const handleFinishQuiz = () => {
        setShowResult(true);
        setQuizStarted(false);
<<<<<<< HEAD

        if (!selectedQuiz) return;

        const timeTaken = Math.floor((Date.now() - startTime) / 1000);
        const totalQuestions = selectedQuiz.questions.length;
        const percentage = (correctAnswers / totalQuestions) * 100;

        // Сохраняем результат
        saveResultMutation.mutate({
            quiz_id: selectedQuiz.id,
            score: correctAnswers,
            total_questions: totalQuestions,
            correct_answers: correctAnswers,
            percentage,
            time_taken: timeTaken,
            answers: userAnswers,
        });
=======
>>>>>>> fix-old-commit
    };

    const resetQuiz = () => {
        setSelectedQuiz(null);
        setCurrentQuestion(0);
        setSelectedAnswer(null);
        setScore(0);
        setCorrectAnswers(0);
        setShowResult(false);
        setAnswered(false);
        setQuizStarted(false);
        setUserAnswers({});
    };

<<<<<<< HEAD
    const getTranslated = (obj: any, field: string) => {
        return obj[`${field}_${currentLang}`] || obj[`${field}_en`] || '';
=======
    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case 'easy': return 'bg-green-100 text-green-700';
            case 'medium': return 'bg-yellow-100 text-yellow-700';
            case 'hard': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
>>>>>>> fix-old-commit
    };

    // Экран результатов
    if (showResult && selectedQuiz) {
        const totalQuestions = selectedQuiz.questions.length;
        const percentage = (correctAnswers / totalQuestions) * 100;

        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 flex items-center justify-center p-4">
                <Card className="max-w-2xl w-full shadow-2xl">
                    <CardContent className="p-12 text-center">
<<<<<<< HEAD
                        <div className={`w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center ${
                            percentage >= 80 ? 'bg-gradient-to-br from-yellow-400 to-orange-500' :
                                percentage >= 60 ? 'bg-gradient-to-br from-blue-400 to-blue-600' :
                                    'bg-gradient-to-br from-gray-300 to-gray-400'
                        }`}>
                            <Trophy className="w-20 h-20 text-white" />
                        </div>

                        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-yellow-600 bg-clip-text text-transparent">
                            {t('quiz.completed')}
                        </h2>

                        <div className="text-7xl font-bold mb-6 text-blue-600">
                            {correctAnswers}/{totalQuestions}
                        </div>

                        <p className="text-2xl mb-6 text-gray-700">
                            {percentage.toFixed(0)}%
                        </p>

                        <div className="flex justify-center gap-4 mb-8">
                            {percentage === 100 && (
                                <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 text-lg">
                                    <Crown className="w-5 h-5 mr-2" />
                                    Perfect Score!
                                </Badge>
                            )}
                            {percentage >= 80 && (
                                <Badge className="bg-green-500 text-white px-6 py-3 text-lg">
                                    <Star className="w-5 h-5 mr-2" />
                                    Excellent!
                                </Badge>
                            )}
                        </div>

                        <div className="flex gap-4 justify-center mt-8">
                            <Button onClick={resetQuiz} size="lg" className="px-8">
                                {t('quiz.backToQuizzes')}
                            </Button>
                            <Button onClick={() => startQuiz(selectedQuiz)} variant="outline" size="lg" className="px-8">
                                {t('quiz.tryAgain')}
=======
                        <Trophy className={`w-24 h-24 mx-auto mb-6 ${
                            percentage >= 80 ? 'text-yellow-500' :
                                percentage >= 60 ? 'text-blue-500' :
                                    'text-gray-400'
                        }`} />
                        <h2 className="text-3xl font-bold mb-4">Quiz Completed!</h2>
                        <div className="text-6xl font-bold mb-6 text-blue-600">
                            {score}/{selectedQuiz.questions.length}
                        </div>
                        <p className="text-xl mb-8 text-gray-600">
                            You scored {percentage.toFixed(0)}%
                        </p>
                        <div className="flex gap-4 justify-center">
                            <Button onClick={resetQuiz} size="lg">
                                Back to Quizzes
                            </Button>
                            <Button onClick={() => startQuiz(selectedQuiz)} variant="outline" size="lg">
                                Try Again
>>>>>>> fix-old-commit
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    // Экран прохождения квиза
    if (selectedQuiz && quizStarted) {
        const question = selectedQuiz.questions[currentQuestion];
        const progress = ((currentQuestion + 1) / selectedQuiz.questions.length) * 100;

        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50">
                <div className="max-w-4xl mx-auto px-4 py-8">
<<<<<<< HEAD
                    {/* Header Card */}
                    <Card className="mb-6 shadow-lg">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h2 className="text-2xl font-bold text-blue-900">
                                        {getTranslated(selectedQuiz, 'title')}
                                    </h2>
                                    <p className="text-gray-600">
                                        Question {currentQuestion + 1} of {selectedQuiz.questions.length}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2 text-lg font-semibold bg-blue-100 px-4 py-2 rounded-lg">
                                    <Clock className="w-5 h-5 text-blue-600" />
                                    <span className="text-blue-900">
                                        {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                                    </span>
                                </div>
                            </div>
                            <Progress value={progress} className="h-3" />
=======
                    {/* Progress Header */}
                    <Card className="mb-6">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h2 className="text-xl font-bold">{selectedQuiz.title}</h2>
                                    <p className="text-sm text-gray-600">
                                        Question {currentQuestion + 1} of {selectedQuiz.questions.length}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2 text-lg font-semibold">
                                    <Clock className="w-5 h-5" />
                                    {formatTime(timeLeft)}
                                </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-blue-600 h-2 rounded-full transition-all"
                                    style={{
                                        width: `${((currentQuestion + 1) / selectedQuiz.questions.length) * 100}%`
                                    }}
                                />
                            </div>
>>>>>>> fix-old-commit
                        </CardContent>
                    </Card>

                    {/* Question Card */}
<<<<<<< HEAD
                    <Card className="shadow-xl">
                        <CardContent className="p-8">
                            <h3 className="text-2xl font-bold mb-8 text-gray-900">
                                {getTranslated(question, 'question')}
                            </h3>

                            <div className="space-y-4 mb-8">
                                {question[`options_${currentLang}`].map((option: string, index: number) => {
=======
                    <Card>
                        <CardContent className="p-8">
                            <h3 className="text-2xl font-bold mb-8">{question.question}</h3>
                            <div className="space-y-4 mb-8">
                                {question.options.map((option, index) => {
>>>>>>> fix-old-commit
                                    const isSelected = selectedAnswer === index;
                                    const isCorrect = index === question.correct_answer;
                                    const showCorrect = answered && isCorrect;
                                    const showIncorrect = answered && isSelected && !isCorrect;

                                    return (
                                        <button
                                            key={index}
                                            onClick={() => handleAnswerSelect(index)}
                                            disabled={answered}
                                            className={`w-full p-5 rounded-xl border-2 text-left transition-all transform hover:scale-[1.02] ${
                                                showCorrect
                                                    ? 'bg-green-50 border-green-500 shadow-lg' :
                                                    showIncorrect
                                                        ? 'bg-red-50 border-red-500 shadow-lg' :
                                                        isSelected
                                                            ? 'bg-blue-50 border-blue-500' :
                                                            'bg-white border-gray-200 hover:border-blue-300 hover:shadow-md'
                                            } ${answered ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                                        >
                                            <div className="flex items-center justify-between">
<<<<<<< HEAD
                                                <span className="font-medium text-lg">{option}</span>
                                                {showCorrect && <CheckCircle className="w-6 h-6 text-green-500" />}
                                                {showIncorrect && <XCircle className="w-6 h-6 text-red-500" />}
=======
                                                <span className="font-medium">{option}</span>
                                                {showCorrect && <CheckCircle className="w-5 h-5 text-green-500" />}
                                                {showIncorrect && <XCircle className="w-5 h-5 text-red-500" />}
>>>>>>> fix-old-commit
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {answered && (
<<<<<<< HEAD
                                <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-6 rounded-r-lg">
                                    <p className="font-semibold mb-2 text-blue-900">
                                        {t('quiz.explanation')}:
                                    </p>
                                    <p className="text-gray-700">
                                        {getTranslated(question, 'explanation')}
                                    </p>
=======
                                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                                    <p className="font-semibold mb-2">Explanation:</p>
                                    <p className="text-gray-700">{question.explanation}</p>
>>>>>>> fix-old-commit
                                </div>
                            )}

                            <Button
                                onClick={handleNextQuestion}
                                disabled={!answered}
                                className="w-full text-lg py-6"
                                size="lg"
                            >
<<<<<<< HEAD
                                {currentQuestion < selectedQuiz.questions.length - 1
                                    ? t('quiz.nextQuestion')
                                    : t('quiz.finish')}
=======
                                {currentQuestion < selectedQuiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
>>>>>>> fix-old-commit
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    // Главный экран
    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600 text-lg">{t('common.loading')}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Hero */}
                <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-yellow-500 rounded-3xl p-8 md:p-12 text-white mb-8 shadow-2xl">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-4 bg-white/20 backdrop-blur rounded-2xl">
                            <Trophy className="w-12 h-12" />
                        </div>
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold mb-2">{t('quiz.title')}</h1>
                            <p className="text-xl text-white/90">{t('quiz.subtitle')}</p>
                        </div>
                    </div>
                </div>

<<<<<<< HEAD
                {/* User Stats */}
                {isAuthenticated && userStats && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        {[
                            { icon: Trophy, label: 'Completed', value: userStats.total_quizzes, color: 'blue' },
                            { icon: Target, label: 'Avg Score', value: `${userStats.average_score.toFixed(0)}%`, color: 'green' },
                            { icon: Award, label: 'Perfect', value: userStats.perfect_scores, color: 'yellow' },
                            { icon: Zap, label: 'Level', value: userStats.level, color: 'purple' },
                        ].map((stat, i) => (
                            <Card key={i} className="shadow-lg hover:shadow-xl transition-shadow">
                                <CardContent className="p-6 text-center">
                                    <stat.icon className={`w-10 h-10 mx-auto mb-2 text-${stat.color}-600`} />
                                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                                    <p className="text-sm text-gray-600">{stat.label}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                {/* Quizzes Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {quizzes?.map((quiz: any) => (
                        <Card key={quiz.id} className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                            <CardHeader>
                                <div className="flex items-start justify-between mb-3">
                                    <CardTitle className="text-xl flex-1">
                                        {getTranslated(quiz, 'title')}
                                    </CardTitle>
                                    <Badge className={
                                        quiz.difficulty === 'easy' ? 'bg-green-500' :
                                            quiz.difficulty === 'medium' ? 'bg-yellow-500' :
                                                'bg-red-500'
                                    }>
                                        {quiz.difficulty}
                                    </Badge>
                                </div>
                                <p className="text-gray-600 text-sm">
                                    {getTranslated(quiz, 'description')}
                                </p>
=======
                {/* Quiz Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {QUIZ_DATA.map((quiz) => (
                        <Card key={quiz.id} className="hover:shadow-xl transition-shadow">
                            <CardHeader>
                                <div className="flex items-start justify-between mb-2">
                                    <CardTitle className="text-xl">{quiz.title}</CardTitle>
                                    <Badge className={getDifficultyColor(quiz.difficulty)}>
                                        {quiz.difficulty}
                                    </Badge>
                                </div>
                                <p className="text-gray-600 text-sm">{quiz.description}</p>
>>>>>>> fix-old-commit
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                                    <div>
                                        <p className="text-sm text-gray-600">Questions</p>
                                        <p className="text-2xl font-bold text-blue-600">{quiz.questions_count}</p>
                                    </div>
<<<<<<< HEAD
                                    <div>
                                        <p className="text-sm text-gray-600">Time</p>
                                        <p className="text-2xl font-bold text-blue-600">{Math.floor(quiz.time_limit / 60)}m</p>
=======
                                    <div className="text-center">
                                        <p className="text-gray-600">{t('quiz.timeLimit')}</p>
                                        <p className="text-xl font-bold text-blue-600">{Math.floor(quiz.timeLimit / 60)}m</p>
>>>>>>> fix-old-commit
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Best</p>
                                        <p className="text-2xl font-bold text-blue-600">
                                            {quiz.user_best_score ? `${quiz.user_best_score.toFixed(0)}%` : '-'}
                                        </p>
                                    </div>
                                </div>
                                <Button className="w-full" onClick={() => startQuiz(quiz)}>
                                    {quiz.user_attempts_count > 0 ? 'Retake Quiz' : 'Start Quiz'}
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Leaderboard */}
                {leaderboard && leaderboard.length > 0 && (
                    <Card className="shadow-xl">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <TrendingUp className="w-6 h-6 text-yellow-600" />
                                Global Leaderboard
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {leaderboard.slice(0, 10).map((entry: any) => (
                                    <div key={entry.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-yellow-50 rounded-lg">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                                                entry.rank === 1 ? 'bg-yellow-400 text-yellow-900' :
                                                    entry.rank === 2 ? 'bg-gray-300 text-gray-700' :
                                                        entry.rank === 3 ? 'bg-orange-400 text-orange-900' :
                                                            'bg-blue-100 text-blue-700'
                                            }`}>
                                                {entry.rank}
                                            </div>
                                            <div>
                                                <p className="font-semibold">{entry.user.username}</p>
                                                <p className="text-sm text-gray-600">
                                                    {entry.quizzes_completed} quizzes • {entry.average_score.toFixed(0)}% avg
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-2xl font-bold text-blue-600">
                                            {entry.points}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}

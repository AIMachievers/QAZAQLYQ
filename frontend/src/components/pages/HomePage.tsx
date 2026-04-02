import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { BookOpen, Calendar, MessageCircle, Award, Users, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store/authStore';

export default function HomePage() {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { isAuthenticated } = useAuthStore();

    const features = [
        { icon: BookOpen, title: t('home.features.richContent.title'), description: t('home.features.richContent.description') },
        { icon: Calendar, title: t('home.features.events.title'), description: t('home.features.events.description') },
        { icon: MessageCircle, title: t('home.features.community.title'), description: t('home.features.community.description') },
        { icon: Award, title: t('home.features.quiz.title'), description: t('home.features.quiz.description') },
        { icon: Users, title: t('home.features.experts.title'), description: t('home.features.experts.description') },
        { icon: Sparkles, title: t('home.features.daily.title'), description: t('home.features.daily.description') }
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-yellow-400 to-blue-400">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 30-30 30L0 30 30 0zm0 10L10 30l20 20 20-20-20-20z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                        backgroundSize: "60px 60px"
                    }}></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 text-center">
                    <div className="flex justify-center mb-6">
                        {/* Image Logo */}
                        <div className="relative">
                            <img
<<<<<<< HEAD
                                src="/assets/withoutQ.png"
=======
                                src="/assets/4.png"
>>>>>>> fix-old-commit
                                alt="Qazaqlyq Logo"
                                className="w-32 h-32 md:w-40 md:h-40 rounded-full shadow-2xl object-cover border-4 border-white"
                                onError={(e) => {
                                    // Fallback to circular Q if image fails
                                    e.currentTarget.style.display = 'none';
                                    const fallback = e.currentTarget.nextElementSibling;
                                    if (fallback) (fallback as HTMLElement).style.display = 'flex';
                                }}
                            />
                            {/* Fallback */}
                            <div className="hidden w-32 h-32 md:w-40 md:h-40 bg-white rounded-full items-center justify-center shadow-2xl">
                                <span className="text-6xl md:text-7xl font-bold text-blue-600">Q</span>
                            </div>
                        </div>
                    </div>
                    <div className="inline-block mb-6 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
                        <span className="text-white">{t('home.welcome')}</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl text-white mb-6 font-bold">{t('home.title')}</h1>
                    <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto">
                        {t('home.subtitle')}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        {!isAuthenticated ? (
                            <>
                                <Button
                                    size="lg"
                                    onClick={() => navigate('/register')}
                                    className="bg-white text-blue-600 hover:bg-yellow-100"
                                >
                                    {t('home.getStarted')}
                                </Button>
                                <Button
                                    size="lg"
                                    variant="outline"
                                    onClick={() => navigate('/login')}
                                    className="border-2 border-white text-white hover:bg-white hover:text-blue-600"
                                >
                                    {t('nav.login')}
                                </Button>
                            </>
                        ) : (
                            <Button
                                size="lg"
                                onClick={() => navigate('/traditions')}
                                className="bg-white text-blue-600 hover:bg-yellow-100"
                            >
                                {t('home.exploreTraditions')}
                            </Button>
                        )}
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <h2 className="text-3xl font-bold text-center mb-4">{t('home.features.title')}</h2>
                <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
                    {t('home.features.subtitle')}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <Card key={index} className="border-2 hover:border-blue-600 transition-colors cursor-pointer">
                            <CardContent className="p-6">
                                <div className="w-12 h-12 bg-yellow-100 rounded-md flex items-center justify-center mb-4">
                                    <feature.icon className="w-6 h-6 text-yellow-600" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* CTA Section */}
            {!isAuthenticated && (
                <div className="bg-yellow-50 py-16 md:py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <Card className="bg-gradient-to-r from-blue-600 to-yellow-400 border-0">
                            <CardContent className="p-12 text-center">
                                <h2 className="text-white mb-4 text-3xl font-bold">{t('home.cta.title')}</h2>
                                <p className="text-white mb-8 max-w-2xl mx-auto text-lg">
                                    {t('home.cta.subtitle')}
                                </p>
                                <Button
                                    size="lg"
                                    onClick={() => navigate('/register')}
                                    className="bg-white text-blue-600 hover:bg-yellow-100"
                                >
                                    {t('home.cta.button')}
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            )}
        </div>
    );
}
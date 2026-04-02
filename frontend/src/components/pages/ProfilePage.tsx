
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { useAuthStore } from '@/store/authStore';
import { articlesService } from '@/services/articles';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Calendar, Edit, FileText } from 'lucide-react';

export default function ProfilePage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { user } = useAuthStore();

    const { data: articles } = useQuery({
        queryKey: ['myArticles'],
        queryFn: () => articlesService.getMyArticles(),
    });

    if (!user) return null;

    const pendingArticles = articles?.filter(a => a.status === 'pending') || [];
    const approvedArticles = articles?.filter(a => a.status === 'approved') || [];
    const rejectedArticles = articles?.filter(a => a.status === 'rejected') || [];

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 py-8">
                <Card className="mb-8">
                    <CardContent className="p-8">
                        <div className="flex items-center gap-6 mb-6">
                            <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-yellow-400 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                                {user.username.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold">{user.username}</h1>
                                <p className="text-gray-600">{user.email}</p>
                                <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                                    <Calendar className="w-4 h-4" />
                                    <span>{t('profile.memberSince')} {new Date(user.created_at).toLocaleDateString()}</span>
                                </div>
                            </div>
                        </div>
                        <Button onClick={() => navigate('/profile/edit')} className="w-full sm:w-auto">
                            <Edit className="w-4 h-4 mr-2" />
                            {t('profile.editProfile')}
                        </Button>
                    </CardContent>
                </Card>

                {/* Articles Section */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>{t('profile.myArticles')}</CardTitle>
                            <Button onClick={() => navigate('/articles/submit')}>
                                <FileText className="w-4 h-4 mr-2" />
                                {t('articles.submit')}
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {/* Pending Articles */}
                        {pendingArticles.length > 0 && (
                            <div className="mb-6">
                                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                    <Badge variant="warning">{t('articles.pending')}</Badge>
                                    <span>({pendingArticles.length})</span>
                                </h3>
                                <div className="space-y-3">
                                    {pendingArticles.map(article => (
                                        <div key={article.id} className="border rounded-lg p-4">
                                            <h4 className="font-semibold">{article.title_en || article.title_ru || article.title_kz}</h4>
                                            <p className="text-sm text-gray-600">{new Date(article.created_at).toLocaleDateString()}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Approved Articles */}
                        {approvedArticles.length > 0 && (
                            <div className="mb-6">
                                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                    <Badge variant="success">{t('articles.approved')}</Badge>
                                    <span>({approvedArticles.length})</span>
                                </h3>
                                <div className="space-y-3">
                                    {approvedArticles.map(article => (
                                        <div key={article.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
                                            <h4 className="font-semibold">{article.title_en || article.title_ru || article.title_kz}</h4>
                                            <p className="text-sm text-gray-600">{new Date(article.created_at).toLocaleDateString()}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Rejected Articles */}
                        {rejectedArticles.length > 0 && (
                            <div>
                                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                    <Badge variant="danger">{t('articles.rejected')}</Badge>
                                    <span>({rejectedArticles.length})</span>
                                </h3>
                                <div className="space-y-3">
                                    {rejectedArticles.map(article => (
                                        <div key={article.id} className="border rounded-lg p-4 bg-red-50">
                                            <h4 className="font-semibold">{article.title_en || article.title_ru || article.title_kz}</h4>
                                            <p className="text-sm text-gray-600 mb-2">{new Date(article.created_at).toLocaleDateString()}</p>
                                            {article.rejection_reason && (
                                                <p className="text-sm text-red-600">Reason: {article.rejection_reason}</p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {articles?.length === 0 && (
                            <div className="text-center py-8 text-gray-600">
                                <p>No articles yet. Start writing!</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
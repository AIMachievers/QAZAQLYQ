


// frontend/src/components/pages/CommunityPage.tsx
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { MessageCircle, Users, TrendingUp, Award, Plus, Search, Eye, Lock, Pin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store/authStore';
import { forumService, ForumTopic } from '@/services/forum';
import { toast } from 'sonner';
import { Select } from '../ui/select';

export default function CommunityPage() {
    const {t} = useTranslation();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const {isAuthenticated} = useAuthStore();
    const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [showNewTopicDialog, setShowNewTopicDialog] = useState(false);
    const [newTopic, setNewTopic] = useState({
        category_id: 0,
        title: '',
        content: ''
    });

    const {data: categories} = useQuery({
        queryKey: ['forum-categories'],
        queryFn: () => forumService.getCategories(),
    });

    const {data: topics, isLoading} = useQuery({
        queryKey: ['forum-topics', selectedCategory, searchQuery],
        queryFn: () => forumService.getTopics({
            category: selectedCategory || undefined,
            search: searchQuery || undefined
        }),
    });

    const createTopicMutation = useMutation({
        mutationFn: (data: { category_id: number; title: string; content: string }) =>
            forumService.createTopic(data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['forum-topics']});
            queryClient.invalidateQueries({queryKey: ['forum-categories']});
            setShowNewTopicDialog(false);
            setNewTopic({category_id: 0, title: '', content: ''});
            toast.success(t('community.topicCreated'));
        },
        onError: () => {
            toast.error(t('community.topicError'));
        }
    });

    const handleCreateTopic = () => {
        if (!isAuthenticated) {
            toast.error(t('community.loginRequired'));
            navigate('/login');
            return;
        }

        if (!newTopic.category_id || !newTopic.title || !newTopic.content) {
            toast.error(t('community.fillAllFields'));
            return;
        }

        createTopicMutation.mutate(newTopic);
    };

    const totalTopics = categories?.reduce((sum, cat) => sum + cat.topics_count, 0) || 0;
    const totalMembers = 5; // This would come from backend

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Hero */}
                <div className="bg-gradient-to-r from-blue-600 to-yellow-400 rounded-2xl p-8 md:p-12 text-white mb-8">
                    <h1 className="text-4xl font-bold mb-4">{t('community.title')}</h1>
                    <p className="text-xl mb-6 max-w-2xl">{t('community.subtitle')}</p>
                    <Button
                        size="lg"
                        className="bg-white text-blue-600 hover:bg-yellow-100"
                        onClick={() => setShowNewTopicDialog(true)}
                    >
                        <Plus className="w-5 h-5 mr-2"/>
                        {t('community.startDiscussion')}
                    </Button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                    {[
                        {
                            icon: Users,
                            label: t('community.members'),
                            value: totalMembers,
                            color: 'bg-blue-100 text-blue-600'
                        },
                        {
                            icon: MessageCircle,
                            label: t('community.discussions'),
                            value: totalTopics,
                            color: 'bg-green-100 text-green-600'
                        },
                        {
                            icon: TrendingUp,
                            label: t('community.activeToday'),
                            value: 1,
                            color: 'bg-yellow-100 text-yellow-600'
                        },
                        {
                            icon: Award,
                            label: t('community.contributors'),
                            value: 234,
                            color: 'bg-purple-100 text-purple-600'
                        },
                    ].map((stat, i) => (
                        <Card key={i}>
                            <CardContent className="p-6">
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 rounded-lg ${stat.color}`}>
                                        <stat.icon className="w-6 h-6"/>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold">{stat.value}</p>
                                        <p className="text-sm text-gray-600">{stat.label}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Search & Filter */}
                <Card className="mb-8">
                    <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1 relative">
                                <Search
                                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"/>
                                <Input
                                    placeholder={t('community.searchDiscussions')}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                            <Select
                                value={selectedCategory?.toString() || ''}
                                onChange={(e) => setSelectedCategory(e.target.value ? Number(e.target.value) : null)}
                                className="md:w-64"
                            >
                                <option value="">{t('community.allCategories')}</option>
                                {categories?.map((cat) => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.icon} {cat.name_en}
                                    </option>
                                ))}
                            </Select>
                        </div>
                    </CardContent>
                </Card>

                {/* Categories Overview */}
                {!selectedCategory && !searchQuery && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        {categories?.map((category) => (
                            <Card
                                key={category.id}
                                className="hover:shadow-lg transition-shadow cursor-pointer"
                                onClick={() => setSelectedCategory(category.id)}
                            >
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <span className="text-2xl">{category.icon}</span>
                                        {category.name_en}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-600 mb-4">{category.description_en}</p>
                                    <div className="flex items-center justify-between text-sm text-gray-500">
                                        <span>{category.topics_count} {t('community.topics')}</span>
                                        {category.last_topic && (
                                            <span>
                                                {t('community.lastPost')}: {new Date(category.last_topic.created_at).toLocaleDateString()}
                                            </span>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                {/* Topics List */}
                {(selectedCategory || searchQuery) && (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold">
                                {searchQuery ? t('community.searchResults') : t('community.discussions')}
                            </h2>
                            {selectedCategory && (
                                <Button variant="outline" onClick={() => setSelectedCategory(null)}>
                                    {t('community.backToCategories')}
                                </Button>
                            )}
                        </div>

                        {isLoading ? (
                            <div className="text-center py-8">{t('common.loading')}</div>
                        ) : topics && topics.length > 0 ? (
                            topics.map((topic: ForumTopic) => (
                                <Card
                                    key={topic.id}
                                    className="hover:shadow-md transition-shadow cursor-pointer"
                                    onClick={() => navigate(`/community/topic/${topic.id}`)}
                                >
                                    <CardContent className="p-6">
                                        <div className="flex items-start gap-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    {topic.is_pinned && (
                                                        <Pin className="w-4 h-4 text-blue-600"/>
                                                    )}
                                                    {topic.is_locked && (
                                                        <Lock className="w-4 h-4 text-gray-600"/>
                                                    )}
                                                    <h3 className="text-xl font-semibold">{topic.title}</h3>
                                                </div>
                                                <p className="text-gray-600 mb-3 line-clamp-2">{topic.content}</p>
                                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                                    <span>
                                                        {t('community.by')} <strong>{topic.author.username}</strong>
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <MessageCircle className="w-4 h-4"/>
                                                        {topic.replies_count}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Eye className="w-4 h-4"/>
                                                        {topic.views_count}
                                                    </span>
                                                    <span>{new Date(topic.created_at).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))
                        ) : (
                            <Card>
                                <CardContent className="p-12 text-center">
                                    <MessageCircle className="w-16 h-16 mx-auto text-gray-300 mb-4"/>
                                    <p className="text-gray-600">{t('community.noTopics')}</p>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                )}
            </div>

            {/* New Topic Dialog */}
            <Dialog open={showNewTopicDialog} onOpenChange={setShowNewTopicDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{t('community.newDiscussion')}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">{t('community.category')}</label>
                            <Select
                                value={newTopic.category_id.toString()}
                                onChange={(e) => setNewTopic({...newTopic, category_id: Number(e.target.value)})}
                            >
                                <option value="0">{t('community.selectCategory')}</option>
                                {categories?.map((cat) => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.icon} {cat.name_en}
                                    </option>
                                ))}
                            </Select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">{t('community.topicTitle')}</label>
                            <Input
                                value={newTopic.title}
                                onChange={(e) => setNewTopic({...newTopic, title: e.target.value})}
                                placeholder={t('community.topicTitlePlaceholder')}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">{t('community.topicContent')}</label>
                            <Textarea
                                value={newTopic.content}
                                onChange={(e) => setNewTopic({...newTopic, content: e.target.value})}
                                rows={6}
                                placeholder={t('community.topicContentPlaceholder')}
                            />
                        </div>
                        <div className="flex gap-4">
                            <Button onClick={handleCreateTopic} className="flex-1">
                                {t('community.createTopic')}
                            </Button>
                            <Button variant="outline" onClick={() => setShowNewTopicDialog(false)} className="flex-1">
                                {t('common.cancel')}
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
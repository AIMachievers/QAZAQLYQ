import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/tabs';
import { api } from '@/services/api';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import {
    Users, FileText, Calendar,
    CheckCircle, XCircle, Shield,
} from 'lucide-react';

export default function AdminPanel() {
    const { t } = useTranslation();
    const queryClient = useQueryClient();
    const [activeTab, setActiveTab] = useState('users');

    // ========================================
    // СТАТИСТИКА (реальные данные)
    // ========================================
    const { data: userStats } = useQuery({
        queryKey: ['admin-user-stats'],
        queryFn: async () => {
            const res = await api.get('/auth/users/stats/');
            return res.data;
        },
    });

    const { data: articleStats } = useQuery({
        queryKey: ['admin-article-stats'],
        queryFn: async () => {
            const pending = await api.get('/articles/?status=pending');
            const approved = await api.get('/articles/?status=approved');
            return {
                pending: pending.data.results?.length || 0,
                approved: approved.data.results?.length || 0,
            };
        },
    });

    const { data: traditionStats } = useQuery({
        queryKey: ['admin-tradition-stats'],
        queryFn: async () => {
            const res = await api.get('/traditions/');
            return {
                total: res.data.results?.length || 0,
            };
        },
    });

    const { data: eventStats } = useQuery({
        queryKey: ['admin-event-stats'],
        queryFn: async () => {
            const res = await api.get('/events/');
            const active = res.data.results?.filter((e: any) =>
                new Date(e.date) > new Date()
            ).length || 0;
            return { active };
        },
    });

    // ========================================
    // PENDING USERS (реальные данные)
    // ========================================
    const { data: pendingUsers } = useQuery({
        queryKey: ['pending-users'],
        queryFn: async () => {
            const res = await api.get('/auth/users/pending_users/');
            return res.data;
        },
    });

    // Мутации для одобрения/отклонения пользователей
    const approveUserMutation = useMutation({
        mutationFn: (userId: number) => api.post(`/auth/users/${userId}/approve/`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pending-users'] });
            queryClient.invalidateQueries({ queryKey: ['admin-user-stats'] });
            toast.success('User approved!');
        },
    });

    const rejectUserMutation = useMutation({
        mutationFn: ({ userId, reason }: { userId: number; reason: string }) =>
            api.post(`/auth/users/${userId}/reject/`, { reason }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pending-users'] });
            queryClient.invalidateQueries({ queryKey: ['admin-user-stats'] });
            toast.success('User rejected');
        },
    });


    // ========================================
// PENDING TRADITIONS
// ========================================
    const { data: pendingTraditions } = useQuery({
        queryKey: ['pending-traditions'],
        queryFn: async () => {
            const res = await api.get('/traditions/?status=pending');
            return res.data.results;
        },
    });

    const approveTraditionMutation = useMutation({
        mutationFn: (id: number) => api.post(`/traditions/${id}/approve/`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pending-traditions'] });
            queryClient.invalidateQueries({ queryKey: ['admin-tradition-stats'] });
            toast.success('Tradition approved!');
        },
    });

    const rejectTraditionMutation = useMutation({
        mutationFn: ({ id, reason }: { id: number; reason: string }) =>
            api.post(`/traditions/${id}/reject/`, { reason }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pending-traditions'] });
            toast.success('Tradition rejected');
        },
    });

// ========================================
// PENDING EVENTS
// ========================================
    const { data: pendingEvents } = useQuery({
        queryKey: ['pending-events'],
        queryFn: async () => {
            const res = await api.get('/events/?status=pending');
            return res.data.results;
        },
    });

    const approveEventMutation = useMutation({
        mutationFn: (id: number) => api.post(`/events/${id}/approve/`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pending-events'] });
            toast.success('Event approved!');
        },
    });

    const rejectEventMutation = useMutation({
        mutationFn: ({ id, reason }: { id: number; reason: string }) =>
            api.post(`/events/${id}/reject/`, { reason }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pending-events'] });
            toast.success('Event rejected');
        },
    });

    // ========================================
    // PENDING ARTICLES (реальные данные)
    // ========================================
    const { data: pendingArticles } = useQuery({
        queryKey: ['pending-articles'],
        queryFn: async () => {
            const res = await api.get('/articles/?status=pending');
            return res.data.results;
        },
    });

    const approveArticleMutation = useMutation({
        mutationFn: (articleId: number) => api.post(`/articles/${articleId}/approve/`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pending-articles'] });
            queryClient.invalidateQueries({ queryKey: ['admin-article-stats'] });
            toast.success('Article approved!');
        },
    });

    const rejectArticleMutation = useMutation({
        mutationFn: ({ articleId, reason }: { articleId: number; reason: string }) =>
            api.post(`/articles/${articleId}/reject/`, { reason }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pending-articles'] });
            queryClient.invalidateQueries({ queryKey: ['admin-article-stats'] });
            toast.success('Article rejected');
        },
    });

    // ========================================
    // HANDLERS
    // ========================================
    const handleApproveUser = (userId: number, userName: string) => {
        if (confirm(`Approve ${userName}?`)) {
            approveUserMutation.mutate(userId);
        }
    };

    const handleRejectUser = (userId: number, userName: string) => {
        const reason = prompt(`Reason for rejecting ${userName}:`) || 'No reason provided';
        if (reason) {
            rejectUserMutation.mutate({ userId, reason });
        }
    };

    const handleApproveArticle = (articleId: number) => {
        approveArticleMutation.mutate(articleId);
    };

    const handleRejectArticle = (articleId: number) => {
        const reason = prompt('Reason for rejection:') || 'Does not meet quality standards';
        rejectArticleMutation.mutate({ articleId, reason });
    };
    const handleApproveTradition = (id: number) => {
        approveTraditionMutation.mutate(id);
    };

    const handleRejectTradition = (id: number) => {
        const reason = prompt('Reason for rejection:') || 'Not relevant';
        rejectTraditionMutation.mutate({ id, reason });
    };

    const handleApproveEvent = (id: number) => {
        approveEventMutation.mutate(id);
    };

    const handleRejectEvent = (id: number) => {
        const reason = prompt('Reason for rejection:') || 'Invalid event';
        rejectEventMutation.mutate({ id, reason });
    };


    // ========================================
    // STATS CARDS
    // ========================================
    const stats = [
        {
            label: 'Total Users',
            value: userStats?.total || 0,
            change: userStats?.pending > 0 ? `${userStats.pending} pending` : 'All approved',
            icon: Users,
            color: 'text-blue-600',
            bgColor: 'bg-blue-50',
        },
        {
            label: 'Pending Articles',
            value: articleStats?.pending || 0,
            change: `${articleStats?.approved || 0} approved`,
            icon: FileText,
            color: 'text-yellow-600',
            bgColor: 'bg-yellow-50',
        },
        {
            label: 'Total Traditions',
            value: traditionStats?.total || 0,
            change: 'In database',
            icon: Shield,
            color: 'text-green-600',
            bgColor: 'bg-green-50',
        },
        {
            label: 'Active Events',
            value: eventStats?.active || 0,
            change: 'Upcoming',
            icon: Calendar,
            color: 'text-purple-600',
            bgColor: 'bg-purple-50',
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-600 rounded-lg">
                            <Shield className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-3xl font-bold text-blue-900">Admin Dashboard</h1>
                    </div>
                    <p className="text-gray-600">
                        Manage users, content, and platform analytics
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => (
                        <Card
                            key={index}
                            className="border-blue-200 shadow-lg hover:shadow-xl transition-shadow"
                        >
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`p-3 ${stat.bgColor} rounded-lg`}>
                                        <stat.icon className={`w-6 h-6 ${stat.color}`} />
                                    </div>
                                    <Badge variant="outline" className="text-green-600 border-green-600">
                                        {stat.change}
                                    </Badge>
                                </div>
                                <div className="text-3xl font-bold mb-1 text-blue-900">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-gray-600">{stat.label}</div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Main Content Tabs */}
                <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                    <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-blue-100">
                        <TabsTrigger value="users">Users</TabsTrigger>
                        <TabsTrigger value="articles">Articles</TabsTrigger>
                        <TabsTrigger value="traditions">Traditions</TabsTrigger>
                        <TabsTrigger value="events">Events</TabsTrigger>
                    </TabsList>

                    {/* USERS TAB */}
                    <TabsContent value="users">
                        <Card className="border-blue-200 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-blue-900">
                                    Pending User Approvals
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {pendingUsers && pendingUsers.length > 0 ? (
                                    <div className="space-y-4">
                                        {pendingUsers.map((user: any) => (
                                            <div
                                                key={user.id}
                                                className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow"
                                            >
                                                <div>
                                                    <h3 className="font-semibold">{user.username}</h3>
                                                    <p className="text-sm text-gray-600">{user.email}</p>
                                                    <p className="text-xs text-gray-500">
                                                        Registered: {new Date(user.created_at).toLocaleDateString()}
                                                    </p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Button
                                                        size="sm"
                                                        className="bg-green-600 hover:bg-green-700"
                                                        onClick={() => handleApproveUser(user.id, user.username)}
                                                    >
                                                        <CheckCircle className="w-4 h-4 mr-1" />
                                                        Approve
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        className="border-red-600 text-red-600 hover:bg-red-50"
                                                        onClick={() => handleRejectUser(user.id, user.username)}
                                                    >
                                                        <XCircle className="w-4 h-4 mr-1" />
                                                        Reject
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-center text-gray-600 py-8">
                                        No pending users
                                    </p>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* ARTICLES TAB */}
                    <TabsContent value="articles">
                        <Card className="border-blue-200 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-blue-900">
                                    Pending Article Reviews
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {pendingArticles && pendingArticles.length > 0 ? (
                                    <div className="space-y-4">
                                        {pendingArticles.map((article: any) => (
                                            <div
                                                key={article.id}
                                                className="border rounded-lg p-6 hover:shadow-md transition-shadow"
                                            >
                                                <h3 className="text-xl font-semibold mb-2">
                                                    {article.title_en || article.title_ru || article.title_kz}
                                                </h3>
                                                <p className="text-sm text-gray-600 mb-2">
                                                    By {article.author.username} • {new Date(article.created_at).toLocaleDateString()}
                                                </p>
                                                <p className="text-gray-700 mb-4 line-clamp-3">
                                                    {article.content_en || article.content_ru || article.content_kz}
                                                </p>
                                                <div className="flex gap-2">
                                                    <Button
                                                        size="sm"
                                                        className="bg-green-600 hover:bg-green-700"
                                                        onClick={() => handleApproveArticle(article.id)}
                                                    >
                                                        <CheckCircle className="w-4 h-4 mr-2" />
                                                        Approve & Publish
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="destructive"
                                                        onClick={() => handleRejectArticle(article.id)}
                                                    >
                                                        <XCircle className="w-4 h-4 mr-2" />
                                                        Reject
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-center text-gray-600 py-8">
                                        No pending articles
                                    </p>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Traditions & Events tabs можно добавить аналогично */}
                    <TabsContent value="traditions">
                        <Card className="border-blue-200 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-blue-900">
                                    Pending Tradition Reviews
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {pendingTraditions && pendingTraditions.length > 0 ? (
                                    <div className="space-y-4">
                                        {pendingTraditions.map((tradition: any) => (
                                            <div
                                                key={tradition.id}
                                                className="border rounded-lg p-6 hover:shadow-md transition-shadow"
                                            >
                                                <h3 className="text-xl font-semibold mb-2">
                                                    {tradition.title_en || tradition.title_ru || tradition.title_kz}
                                                </h3>
                                                <p className="text-sm text-gray-600 mb-2">
                                                    Added by {tradition.author?.username}
                                                </p>
                                                <p className="text-gray-700 mb-4 line-clamp-3">
                                                    {tradition.description_en || tradition.description_ru || tradition.description_kz}
                                                </p>
                                                <div className="flex gap-2">
                                                    <Button
                                                        size="sm"
                                                        className="bg-green-600 hover:bg-green-700"
                                                        onClick={() => handleApproveTradition(tradition.id)}
                                                    >
                                                        <CheckCircle className="w-4 h-4 mr-2" />
                                                        Approve
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="destructive"
                                                        onClick={() => handleRejectTradition(tradition.id)}
                                                    >
                                                        <XCircle className="w-4 h-4 mr-2" />
                                                        Reject
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-center text-gray-600 py-8">
                                        No pending traditions
                                    </p>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="events">
                        <Card className="border-blue-200 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-blue-900">
                                    Pending Event Reviews
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {pendingEvents && pendingEvents.length > 0 ? (
                                    <div className="space-y-4">
                                        {pendingEvents.map((event: any) => (
                                            <div
                                                key={event.id}
                                                className="border rounded-lg p-6 hover:shadow-md transition-shadow"
                                            >
                                                <h3 className="text-xl font-semibold mb-2">
                                                    {event.title}
                                                </h3>
                                                <p className="text-sm text-gray-600 mb-2">
                                                    Date: {new Date(event.date).toLocaleDateString()}
                                                </p>
                                                <p className="text-gray-700 mb-4 line-clamp-3">
                                                    {event.description}
                                                </p>
                                                <div className="flex gap-2">
                                                    <Button
                                                        size="sm"
                                                        className="bg-green-600 hover:bg-green-700"
                                                        onClick={() => handleApproveEvent(event.id)}
                                                    >
                                                        <CheckCircle className="w-4 h-4 mr-2" />
                                                        Approve
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="destructive"
                                                        onClick={() => handleRejectEvent(event.id)}
                                                    >
                                                        <XCircle className="w-4 h-4 mr-2" />
                                                        Reject
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-center text-gray-600 py-8">
                                        No pending events
                                    </p>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>

                </Tabs>
            </div>
        </div>
    );
}

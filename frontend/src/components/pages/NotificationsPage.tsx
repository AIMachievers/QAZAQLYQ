import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Bell, CheckCheck } from 'lucide-react';
import { notificationsService } from '@/services/notifications';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import type { Notification } from '@/types';

export default function NotificationsPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { data: notifications, isLoading } = useQuery({
        queryKey: ['notifications'],
        queryFn: () => notificationsService.getAll(),
    });

    const markReadMutation = useMutation({
        mutationFn: (id: number) => notificationsService.markRead(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notifications'] });
        },
    });

    const markAllReadMutation = useMutation({
        mutationFn: () => notificationsService.markAllRead(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notifications'] });
            toast.success(t('notifications.allMarkedRead'));
        },
    });

    const handleNotificationClick = (notification: Notification) => {
        if (!notification.is_read) {
            markReadMutation.mutate(notification.id);
        }
        if (notification.link) {
            navigate(notification.link);
        }
    };

    const getNotificationIcon = (type: string) => {
        const icons: Record<string, string> = {
            comment_reply: '💬',
            new_tradition: '📚',
            article_approved: '✅',
            article_rejected: '❌',
            new_event: '📅',
            admin_announcement: '📢',
        };
        return icons[type] || '🔔';
    };

    const unreadCount = notifications?.filter(n => !n.is_read).length || 0;

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <Bell className="w-12 h-12 mx-auto text-gray-400 mb-4 animate-pulse" />
                    <p className="text-gray-600">{t('common.loading')}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <Bell className="w-8 h-8 text-blue-600" />
                            <div>
                                <h1 className="text-3xl font-bold text-blue-900">
                                    {t('notifications.title')}
                                </h1>
                                {unreadCount > 0 && (
                                    <p className="text-sm text-gray-600">
                                        {unreadCount} {t('notifications.unread')}
                                    </p>
                                )}
                            </div>
                        </div>
                        {unreadCount > 0 && (
                            <Button
                                onClick={() => markAllReadMutation.mutate()}
                                variant="outline"
                                className="flex items-center gap-2"
                            >
                                <CheckCheck className="w-4 h-4" />
                                {t('notifications.markAllRead')}
                            </Button>
                        )}
                    </div>
                </div>

                {/* Notifications List */}
                {notifications && notifications.length > 0 ? (
                    <div className="space-y-3">
                        {notifications.map((notification) => (
                            <Card
                                key={notification.id}
                                className={`cursor-pointer transition-all hover:shadow-md ${
                                    !notification.is_read
                                        ? 'bg-blue-50 border-blue-200'
                                        : 'bg-white'
                                }`}
                                onClick={() => handleNotificationClick(notification)}
                            >
                                <CardContent className="p-4">
                                    <div className="flex items-start gap-4">
                                        <div className="text-3xl flex-shrink-0">
                                            {getNotificationIcon(notification.notification_type)}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-2 mb-1">
                                                <h3 className="font-semibold text-gray-900">
                                                    {notification.title}
                                                </h3>
                                                {!notification.is_read && (
                                                    <Badge className="bg-blue-600 text-white flex-shrink-0">
                                                        {t('notifications.new')}
                                                    </Badge>
                                                )}
                                            </div>
                                            <p className="text-gray-700 mb-2">
                                                {notification.message}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                {new Date(notification.created_at).toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card>
                        <CardContent className="p-12 text-center">
                            <Bell className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                            <h2 className="text-xl font-semibold text-gray-700 mb-2">
                                {t('notifications.noNotifications')}
                            </h2>
                            <p className="text-gray-500 mb-6">
                                {t('notifications.noNotificationsDesc')}
                            </p>
                            <Button onClick={() => navigate('/')}>
                                {t('notifications.backToHome')}
                            </Button>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
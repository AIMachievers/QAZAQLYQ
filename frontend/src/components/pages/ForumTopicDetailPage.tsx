import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { ArrowLeft, MessageCircle, Eye, Clock, Lock, Pin, Send } from 'lucide-react';
import { forumService } from '@/services/forum';
import { useAuthStore } from '@/store/authStore';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

export default function ForumTopicDetailPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const queryClient = useQueryClient();
    const { isAuthenticated } = useAuthStore();
    const [replyContent, setReplyContent] = useState('');

    const { data: topic, isLoading } = useQuery({
        queryKey: ['forum-topic', id],
        queryFn: () => forumService.getTopic(Number(id)),
    });

    const { data: replies } = useQuery({
        queryKey: ['forum-replies', id],
        queryFn: () => forumService.getReplies(Number(id)),
        enabled: !!id,
    });

    const replyMutation = useMutation({
        mutationFn: (content: string) => forumService.addReply(Number(id), content),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['forum-replies', id] });
            queryClient.invalidateQueries({ queryKey: ['forum-topic', id] });
            setReplyContent('');
            toast.success(t('community.replyPosted'));
        },
        onError: () => {
            toast.error(t('community.replyError'));
        }
    });

    const handleReply = () => {
        if (!isAuthenticated) {
            toast.error(t('community.loginRequired'));
            navigate('/login');
            return;
        }

        if (!replyContent.trim()) {
            toast.error(t('community.emptyReply'));
            return;
        }

        replyMutation.mutate(replyContent);
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <p className="text-gray-600">{t('common.loading')}</p>
        </div>
    );
    }

    if (!topic) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
            <p className="text-gray-600 mb-4">{t('community.topicNotFound')}</p>
        <Button onClick={() => navigate('/community')}>
        {t('community.backToForum')}
        </Button>
        </div>
        </div>
    );
    }

    return (
        <div className="min-h-screen bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 py-8">
            {/* Breadcrumbs */}
            <div className="mb-6">
    <Button
        variant="ghost"
    onClick={() => navigate('/community')}
    className="mb-4"
    >
    <ArrowLeft className="w-4 h-4 mr-2" />
        {t('community.backToForum')}
    </Button>
    <div className="flex items-center gap-2 text-sm text-gray-600">
    <span className="cursor-pointer hover:text-blue-600" onClick={() => navigate('/community')}>
    {t('community.title')}
    </span>
    <span>/</span>
    <span className="cursor-pointer hover:text-blue-600">
        {topic.category.icon} {topic.category.name_en}
    </span>
    <span>/</span>
    <span className="text-gray-900">{topic.title}</span>
        </div>
        </div>

    {/* Topic Card */}
    <Card className="mb-6">
    <CardContent className="p-8">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
        {topic.is_pinned && (
                <Badge className="bg-blue-100 text-blue-700">
                <Pin className="w-3 h-3 mr-1" />
                    {t('community.pinned')}
        </Badge>
)}
    {topic.is_locked && (
        <Badge className="bg-gray-100 text-gray-700">
        <Lock className="w-3 h-3 mr-1" />
            {t('community.locked')}
        </Badge>
    )}
    <Badge className="bg-yellow-100 text-yellow-700">
        {topic.category.icon} {topic.category.name_en}
    </Badge>
    </div>

    <h1 className="text-3xl font-bold mb-6">{topic.title}</h1>

    {/* Author Info */}
    <div className="flex items-center gap-4 mb-6 pb-6 border-b">
    <Avatar className="w-12 h-12">
    <AvatarImage src={topic.author.avatar} />
    <AvatarFallback className="bg-blue-600 text-white">
    {topic.author.username.substring(0, 2).toUpperCase()}
    </AvatarFallback>
    </Avatar>
    <div>
    <p className="font-semibold">{topic.author.username}</p>
        <div className="flex items-center gap-3 text-sm text-gray-600">
    <span className="flex items-center gap-1">
    <Clock className="w-4 h-4" />
        {new Date(topic.created_at).toLocaleString()}
        </span>
        <span className="flex items-center gap-1">
    <Eye className="w-4 h-4" />
        {topic.views_count} views
    </span>
    <span className="flex items-center gap-1">
    <MessageCircle className="w-4 h-4" />
        {topic.replies_count} replies
    </span>
    </div>
    </div>
    </div>

    {/* Content */}
    <div className="prose max-w-none">
    <p className="text-gray-700 whitespace-pre-wrap">{topic.content}</p>
        </div>
        </CardContent>
        </Card>

    {/* Replies */}
    {replies && replies.length > 0 && (
        <div className="mb-6 space-y-4">
        <h2 className="text-2xl font-bold">
            {topic.replies_count} {t('community.replies')}
        </h2>
        {replies.map((reply) => (
            <Card key={reply.id}>
            <CardContent className="p-6">
            <div className="flex gap-4">
            <Avatar className="w-10 h-10 flex-shrink-0">
            <AvatarImage src={reply.author.avatar} />
        <AvatarFallback className="bg-blue-600 text-white">
            {reply.author.username.substring(0, 2).toUpperCase()}
            </AvatarFallback>
            </Avatar>
            <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
        <span className="font-semibold">{reply.author.username}</span>
            <span className="text-sm text-gray-500">
            {new Date(reply.created_at).toLocaleString()}
            </span>
            </div>
            <p className="text-gray-700 whitespace-pre-wrap">{reply.content}</p>
            </div>
            </div>
            </CardContent>
            </Card>
        ))}
        </div>
    )}

    {/* Reply Form */}
    {!topic.is_locked && (
        <Card>
            <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-4">{t('community.postReply')}</h3>
        {isAuthenticated ? (
                <div className="space-y-4">
                <Textarea
                    value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            rows={6}
            placeholder={t('community.replyPlaceholder')}
            />
            <Button
            onClick={handleReply}
            disabled={replyMutation.isPending || !replyContent.trim()}
            className="w-full sm:w-auto"
            >
            <Send className="w-4 h-4 mr-2" />
                {replyMutation.isPending ? t('common.posting') : t('community.postReply')}
                </Button>
                </div>
        ) : (
            <div className="text-center py-8 bg-gray-50 rounded-lg">
            <p className="text-gray-600 mb-4">
                {t('community.loginToReply')}
            </p>
            <Button onClick={() => navigate('/login')}>
            {t('nav.login')}
            </Button>
            </div>
        )}
        </CardContent>
        </Card>
    )}

    {topic.is_locked && (
        <Card className="bg-gray-50">
        <CardContent className="p-6 text-center">
        <Lock className="w-12 h-12 mx-auto text-gray-400 mb-4" />
        <p className="text-gray-600">{t('community.topicLocked')}</p>
    </CardContent>
    </Card>
    )}
    </div>
    </div>
);
}
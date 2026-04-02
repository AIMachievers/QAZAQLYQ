// frontend/src/components/pages/AIAssistantPage.tsx
import { useState, useRef, useEffect } from 'react';
import { Card, CardContent} from '../ui/card';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Send, Sparkles, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store/authStore';
import { aiService } from '@/services/ai';
import { toast } from 'sonner';
import type { ChatMessage } from '@/types';

export default function AIAssistantPage() {
    const { t } = useTranslation();
    const { user, isAuthenticated } = useAuthStore();
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        // Welcome message
        if (messages.length === 0) {
            setMessages([
                {
                    role: 'assistant',
                    content: t('ai.welcomeMessage') || 'Hello! I\'m your AI assistant specializing in Kazakh culture and traditions. How can I help you today?'
                }
            ]);
        }
    }, []);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        if (!isAuthenticated) {
            toast.error(t('ai.loginRequired') || 'Please login to use the AI assistant');
            return;
        }

        const userMessage: ChatMessage = {
            role: 'user',
            content: input.trim()
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const language = localStorage.getItem('language') as 'en' | 'ru' | 'kz' || 'en';
            const response = await aiService.chat([...messages, userMessage], language);

            const assistantMessage: ChatMessage = {
                role: 'assistant',
                content: response
            };

            setMessages(prev => [...prev, assistantMessage]);
        } catch (error: any) {
            toast.error(error.response?.data?.error || t('ai.error') || 'Failed to get response');
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const suggestedQuestions = [
        t('ai.question1') || 'Tell me about Nauryz celebration',
        t('ai.question2') || 'What is traditional Kazakh cuisine?',
        t('ai.question3') || 'Explain Kazakh wedding traditions',
        t('ai.question4') || 'What are popular Kazakh musical instruments?'
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-yellow-400 rounded-2xl p-8 mb-6 text-white">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                            <Sparkles className="w-8 h-8" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">{t('ai.title') || 'AI Cultural Assistant'}</h1>
                            <p className="text-white/90">{t('ai.subtitle') || 'Ask me anything about Kazakh culture and traditions'}</p>
                        </div>
                    </div>
                </div>

                {/* Chat Container */}
                <Card className="mb-4">
                    <CardContent className="p-0">
                        {/* Messages */}
                        <div className="h-[500px] overflow-y-auto p-6 space-y-4">
                            {messages.map((message, index) => (
                                <div
                                    key={index}
                                    className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                                >
                                    <Avatar className="w-10 h-10 flex-shrink-0">
                                        {message.role === 'assistant' ? (
                                            <div className="w-full h-full bg-gradient-to-br from-blue-600 to-yellow-400 flex items-center justify-center">
                                                <Sparkles className="w-5 h-5 text-white" />
                                            </div>
                                        ) : (
                                            <AvatarFallback className="bg-blue-100 text-blue-700 font-semibold">
                                                {user?.username.substring(0, 2).toUpperCase() || 'U'}
                                            </AvatarFallback>
                                        )}
                                    </Avatar>
                                    <div
                                        className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                                            message.role === 'user'
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-gray-100 text-gray-900'
                                        }`}
                                    >
                                        <p className="whitespace-pre-wrap">{message.content}</p>
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex gap-3">
                                    <Avatar className="w-10 h-10">
                                        <div className="w-full h-full bg-gradient-to-br from-blue-600 to-yellow-400 flex items-center justify-center">
                                            <Sparkles className="w-5 h-5 text-white" />
                                        </div>
                                    </Avatar>
                                    <div className="bg-gray-100 rounded-2xl px-4 py-3">
                                        <Loader2 className="w-5 h-5 animate-spin text-gray-600" />
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Suggested Questions (show only at start) */}
                        {messages.length <= 1 && (
                            <div className="px-6 pb-4">
                                <p className="text-sm text-gray-600 mb-3">{t('ai.suggested') || 'Suggested questions:'}</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    {suggestedQuestions.map((question, index) => (
                                        <button
                                            key={index}
                                            onClick={() => {
                                                setInput(question);
                                            }}
                                            className="text-left p-3 rounded-lg border border-gray-200 hover:border-blue-600 hover:bg-blue-50 transition-colors text-sm"
                                        >
                                            {question}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Input Area */}
                        <div className="border-t p-4">
                            <div className="flex gap-3">
                                <Textarea
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    placeholder={t('ai.placeholder') || 'Ask about Kazakh culture...'}
                                    className="resize-none"
                                    rows={2}
                                    disabled={!isAuthenticated || isLoading}
                                />
                                <Button
                                    onClick={handleSend}
                                    disabled={!input.trim() || isLoading || !isAuthenticated}
                                    className="px-6"
                                >
                                    {isLoading ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        <Send className="w-5 h-5" />
                                    )}
                                </Button>
                            </div>
                            {!isAuthenticated && (
                                <p className="text-sm text-red-600 mt-2">
                                    {t('ai.loginRequired') || 'Please login to use the AI assistant'}
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Info Card */}
                <Card>
                    <CardContent className="p-6">
                        <h3 className="font-semibold mb-2">{t('ai.infoTitle') || 'About this assistant'}</h3>
                        <p className="text-sm text-gray-600">
                            {t('ai.infoText') || 'This AI assistant is trained to provide accurate information about Kazakh culture, traditions, language, and history. Feel free to ask any questions!'}
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
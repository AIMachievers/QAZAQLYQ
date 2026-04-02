
import { api } from './api';
import type { ChatMessage } from '../types';

export const aiService = {
    async chat(messages: ChatMessage[], language: 'en' | 'ru' | 'kz'): Promise<string> {
        const response = await api.post('/ai/chat/', { messages, language });
        return response.data.message;
    },
};
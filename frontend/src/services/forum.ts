import { api } from './api';

export interface ForumCategory {
    id: number;
    name_en: string;
    name_ru: string;
    name_kz: string;
    description_en: string;
    description_ru: string;
    description_kz: string;
    icon: string;
    topics_count: number;
    last_topic: any;
}

export interface ForumTopic {
    id: number;
    category: ForumCategory;
    author: any;
    title: string;
    content: string;
    is_pinned: boolean;
    is_locked: boolean;
    views_count: number;
    replies_count: number;
    last_reply: any;
    created_at: string;
    updated_at: string;
}

export interface ForumReply {
    id: number;
    author: any;
    content: string;
    created_at: string;
}

export const forumService = {
    async getCategories(): Promise<ForumCategory[]> {
        const response = await api.get('/forum/categories/');
        return response.data.results;
    },

    async getTopics(params?: { category?: number; search?: string }): Promise<ForumTopic[]> {
        const response = await api.get('/forum/topics/', { params });
        return response.data.results;
    },

    async getTopic(id: number): Promise<ForumTopic> {
        const response = await api.get(`/forum/topics/${id}/`);
        return response.data;
    },

    async createTopic(data: { category_id: number; title: string; content: string }): Promise<ForumTopic> {
        const response = await api.post('/forum/topics/', data);
        return response.data;
    },

    async getReplies(topicId: number): Promise<ForumReply[]> {
        const response = await api.get(`/forum/topics/${topicId}/replies/`);
        return response.data;
    },

    async addReply(topicId: number, content: string): Promise<ForumReply> {
        const response = await api.post(`/forum/topics/${topicId}/reply/`, { content });
        return response.data;
    },
};
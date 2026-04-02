
import { api } from './api';
import type { Article } from '../types';

export const articlesService = {
    async getAll(params?: {
        status?: string;
        category?: number;
        author?: number;
    }): Promise<Article[]> {
        const response = await api.get('/articles/', { params });
        return response.data.results;
    },

    async getById(id: number): Promise<Article> {
        const response = await api.get(`/articles/${id}/`);
        return response.data;
    },

    async create(data: FormData): Promise<Article> {
        const response = await api.post('/articles/', data, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    async getMyArticles(): Promise<Article[]> {
        const response = await api.get('/articles/my_articles/');
        return response.data;
    },

    async approve(id: number): Promise<void> {
        await api.post(`/articles/${id}/approve/`);
    },

    async reject(id: number, reason: string): Promise<void> {
        await api.post(`/articles/${id}/reject/`, { reason });
    },
};


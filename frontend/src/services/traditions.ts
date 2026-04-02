
import { api } from './api';
import type { Tradition, Category } from '../types';

export const traditionsService = {
    async getAll(params?: {
        category?: number;
        season?: string;
        search?: string;
        ordering?: string;
    }): Promise<Tradition[]> {
        const response = await api.get('/traditions/', { params });
        return response.data.results;
    },

    async getById(id: number): Promise<Tradition> {
        const response = await api.get(`/traditions/${id}/`);
        return response.data;
    },

    async getCategories(): Promise<Category[]> {
        const response = await api.get('/traditions/categories/');
        return response.data.results;
    },
};


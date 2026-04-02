
import { api } from './api';
import type { Event } from '../types';

export const eventsService = {
    async getAll(params?: {
        event_type?: string;
        city?: string;
        is_featured?: boolean;
        search?: string;
    }): Promise<Event[]> {
        const response = await api.get('/events/', { params });
        return response.data.results;
    },

    async getById(id: number): Promise<Event> {
        const response = await api.get(`/events/${id}/`);
        return response.data;
    },

    async register(id: number): Promise<void> {
        await api.post(`/events/${id}/register/`);
    },

    async unregister(id: number): Promise<void> {
        await api.post(`/events/${id}/unregister/`);
    },
};


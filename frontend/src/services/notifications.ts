
import { api } from './api';
import type { Notification } from '../types';

export const notificationsService = {
    async getAll(): Promise<Notification[]> {
        const response = await api.get('/notifications/');
        return response.data.results;
    },

    async markRead(id: number): Promise<void> {
        await api.post(`/notifications/${id}/mark_read/`);
    },

    async markAllRead(): Promise<void> {
        await api.post('/notifications/mark_all_read/');
    },
};

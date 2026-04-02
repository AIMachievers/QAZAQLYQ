
import { api } from './api';
import type { Comment } from '../types';

export const socialService = {
    async toggleLike(model: string, objectId: number): Promise<void> {
        await api.post('/social/like/', { model, object_id: objectId });
    },

    async toggleBookmark(model: string, objectId: number): Promise<void> {
        await api.post('/social/bookmark/', { model, object_id: objectId });
    },

    async getComments(model: string, objectId: number): Promise<Comment[]> {
        const response = await api.get('/social/comments/', {
            params: { model, object_id: objectId },
        });
        return response.data;
    },

    async addComment(model: string, objectId: number, text: string, parentId?: number): Promise<Comment> {
        const response = await api.post('/social/comments/add/', {
            model,
            object_id: objectId,
            text,
            parent_id: parentId,
        });
        return response.data;
    },
};


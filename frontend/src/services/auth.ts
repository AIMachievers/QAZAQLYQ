
import { api } from './api';
import type { User, AuthTokens } from '../types';

export const authService = {
    async register(data: {
        username: string;
        email: string;
        password: string;
        password2: string;
        first_name?: string;
        last_name?: string;
    }): Promise<AuthTokens> {
        const response = await api.post('/auth/register/', data);
        const { access, refresh, user } = response.data;

        localStorage.setItem('access_token', access);
        localStorage.setItem('refresh_token', refresh);

        return response.data;
    },

    async login(email: string, password: string): Promise<AuthTokens> {
        const response = await api.post('/auth/login/', { email, password });
        const { access, refresh } = response.data;

        localStorage.setItem('access_token', access);
        localStorage.setItem('refresh_token', refresh);

        return response.data;
    },

    logout() {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
    },

    async getProfile(): Promise<User> {
        const response = await api.get('/auth/profile/');
        return response.data;
    },

    async updateProfile(data: Partial<User>): Promise<User> {
        const response = await api.patch('/auth/profile/', data);
        return response.data;
    },

    isAuthenticated(): boolean {
        return !!localStorage.getItem('access_token');
    },
};


import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';
import { authService } from '../services/auth';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (data: any) => Promise<void>;
    logout: () => void;
    fetchProfile: () => Promise<void>;
    updateProfile: (data: Partial<User>) => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: authService.isAuthenticated(),
            isLoading: false,

            login: async (email: string, password: string) => {
                set({ isLoading: true });
                try {
                    const { user } = await authService.login(email, password);
                    set({ user, isAuthenticated: true });
                } finally {
                    set({ isLoading: false });
                }
            },

            register: async (data: any) => {
                set({ isLoading: true });
                try {
                    const { user } = await authService.register(data);
                    set({ user, isAuthenticated: true });
                } finally {
                    set({ isLoading: false });
                }
            },

            logout: () => {
                authService.logout();
                set({ user: null, isAuthenticated: false });
            },

            fetchProfile: async () => {
                set({ isLoading: true });
                try {
                    const user = await authService.getProfile();
                    set({ user, isAuthenticated: true });
                } catch (error) {
                    set({ user: null, isAuthenticated: false });
                } finally {
                    set({ isLoading: false });
                }
            },

            updateProfile: async (data: Partial<User>) => {
                const user = await authService.updateProfile(data);
                set({ user });
            },
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({ user: state.user }),
        }
    )
);


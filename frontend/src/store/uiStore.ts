
import { create } from 'zustand';

interface UIState {
    language: 'en' | 'ru' | 'kz';
    setLanguage: (lang: 'en' | 'ru' | 'kz') => void;
    isMobileMenuOpen: boolean;
    setMobileMenuOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
    language: (localStorage.getItem('language') as 'en' | 'ru' | 'kz') || 'en',

    setLanguage: (lang) => {
        localStorage.setItem('language', lang);
        set({ language: lang });
    },

    isMobileMenuOpen: false,
    setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
}));



export interface User {
    id: number;
    username: string;
    email: string;
    first_name: string;
    last_name: string;
    avatar?: string;
    bio?: string;
    role: 'user' | 'admin' | 'moderator';
    preferred_language: 'en' | 'ru' | 'kz';
    created_at: string;
}

export interface Category {
    id: number;
    name_en: string;
    name_ru: string;
    name_kz: string;
    slug: string;
    icon?: string;
}

export interface Tradition {
    id: number;
    category: Category;
    title_en: string;
    title_ru: string;
    title_kz: string;
    content_en: string;
    content_ru: string;
    content_kz: string;
    slug: string;
    main_image?: string;
    images: string[];
    video_url?: string;
    season: 'spring' | 'summer' | 'autumn' | 'winter' | 'all';
    popularity: number;
    views_count: number;
    likes_count: number;
    comments_count: number;
    is_liked: boolean;
    is_bookmarked: boolean;
    created_at: string;
    updated_at: string;
}

export interface Article {
    id: number;
    author: User;
    category?: Category;
    title_en?: string;
    title_ru?: string;
    title_kz?: string;
    content_en?: string;
    content_ru?: string;
    content_kz?: string;
    main_image?: string;
    images: string[];
    status: 'pending' | 'approved' | 'rejected';
    rejection_reason?: string;
    views_count: number;
    likes_count: number;
    comments_count: number;
    reviewed_by?: User;
    reviewed_at?: string;
    created_at: string;
    updated_at: string;
}

export interface Event {
    id: number;
    title_en: string;
    title_ru: string;
    title_kz: string;
    description_en: string;
    description_ru: string;
    description_kz: string;
    event_type: 'festival' | 'exhibition' | 'workshop' | 'performance' | 'conference';
    date: string;
    time: string;
    end_date?: string;
    city: string;
    location: string;
    address?: string;
    main_image: string;
    images: string[];
    capacity: number;
    attendees_count: number;
    is_full: boolean;
    is_featured: boolean;
    is_registered: boolean;
    created_by: User;
    created_at: string;
    updated_at: string;
}

export interface Comment {
    id: number;
    user: User;
    text: string;
    parent?: number;
    replies: Comment[];
    created_at: string;
    updated_at: string;
}

export interface Notification {
    id: number;
    notification_type: string;
    title: string;
    message: string;
    link?: string;
    payload: any;
    is_read: boolean;
    created_at: string;
}

export interface AuthTokens {
    access: string;
    refresh: string;
    user: User;
}

export interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

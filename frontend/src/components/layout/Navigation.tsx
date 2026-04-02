import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Home, BookOpen, Calendar, MessageCircle, Trophy, Settings, LogOut, Menu, X, Bell, Sparkles } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useQuery } from "@tanstack/react-query";
import { notificationsService } from '@/services/notifications';

export default function Navigation() {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, isAuthenticated, logout } = useAuthStore();
    const { language, setLanguage } = useUIStore();
    const { t, i18n } = useTranslation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const { data: notifications } = useQuery({
        queryKey: ['notifications'],
        queryFn: () => notificationsService.getAll(),
        enabled: isAuthenticated,
    });

    const unreadCount = notifications?.filter(n => !n.is_read).length || 0;

    const navItems = [
        { id: 'home', label: t('nav.home'), icon: Home, path: '/' },
        { id: 'traditions', label: t('nav.traditions'), icon: BookOpen, path: '/traditions' },
        { id: 'events', label: t('nav.events'), icon: Calendar, path: '/events' },
        { id: 'community', label: t('nav.community'), icon: MessageCircle, path: '/community' },
        { id: 'quiz', label: t('nav.quiz'), icon: Trophy, path: '/quiz' },
        { id: 'ai', label: t('nav.aiAssistant'), icon: Sparkles, path: '/ai-assistant' },
    ];

    const handleLanguageChange = (lang: 'en' | 'ru' | 'kz') => {
        setLanguage(lang);
        i18n.changeLanguage(lang);
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const isActive = (path: string) => location.pathname === path;

    return (
        <nav className="sticky top-0 z-50 bg-blue-900 border-b border-yellow-400 shadow-lg">
            <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
                <div className="flex justify-between items-center h-16">
                    {/* Logo - Fixed Width */}
                    <div
                        className="flex items-center cursor-pointer hover:opacity-90 transition-opacity flex-shrink-0 w-40"
                        onClick={() => navigate('/')}
                    >
                        <img
<<<<<<< HEAD
                            src="/assets/withoutQ.png"
=======
                            src="/assets/4.png"
>>>>>>> fix-old-commit
                            alt="Qazaqlyq"
                            className="h-10 w-10 mr-2 rounded-lg object-contain border-2 border-yellow-400"
                            onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                const fallback = e.currentTarget.nextElementSibling;
                                if (fallback) (fallback as HTMLElement).style.display = 'flex';
                            }}
                        />
                        <div className="h-10 w-10 bg-yellow-400 rounded-lg hidden items-center justify-center mr-2 border-2 border-yellow-300 shadow-lg flex-shrink-0">
                            <span className="text-blue-900 font-bold text-xl">Q</span>
                        </div>
                        <span className="text-base sm:text-xl text-yellow-400 font-semibold whitespace-nowrap">Qazaqlyq</span>
                    </div>

                    {/* Desktop Navigation - Centered, Scrollable */}
                    <div className="hidden lg:flex flex-1 justify-center mx-4">
                        <div className="flex items-center space-x-1 overflow-x-auto scrollbar-hide max-w-3xl">
                            {navItems.map((item) => (
                                <Button
                                    key={item.id}
                                    variant={isActive(item.path) ? 'default' : 'ghost'}
                                    onClick={() => navigate(item.path)}
                                    className={`whitespace-nowrap text-sm flex-shrink-0 ${
                                        isActive(item.path)
                                            ? 'bg-yellow-400 text-blue-900 hover:bg-yellow-300'
                                            : 'text-yellow-300 hover:text-yellow-100 hover:bg-blue-800'
                                    }`}
                                    size="sm"
                                >
                                    <item.icon className="w-4 h-4 mr-1.5" />
                                    <span className="hidden xl:inline">{item.label}</span>
                                </Button>
                            ))}
                        </div>
                    </div>

                    {/* Right Side - Fixed Width */}
                    <div className="flex items-center space-x-2 flex-shrink-0">
                        {/* Language Selector */}
                        <select
                            value={language}
                            onChange={(e) => handleLanguageChange(e.target.value as 'en' | 'ru' | 'kz')}
                            className="bg-blue-800 text-yellow-400 border-2 border-yellow-400 rounded-md px-2 py-1 text-xs font-semibold cursor-pointer hover:bg-blue-700 transition-colors focus:outline-none"
                        >
                            <option value="en">EN</option>
                            <option value="ru">RU</option>
                            <option value="kz">KZ</option>
                        </select>

                        {isAuthenticated && user ? (
                            <>
                                {/* Notifications */}
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => navigate('/notifications')}
                                    className="text-yellow-400 hover:text-yellow-300 relative hidden sm:flex h-9 w-9"
                                >
                                    <Bell className="w-4 h-4" />
                                    {unreadCount > 0 && (
                                        <span className="absolute top-0.5 right-0.5 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
                                            {unreadCount > 9 ? '9+' : unreadCount}
                                        </span>
                                    )}
                                </Button>

                                {/* User Avatar */}
                                <div onClick={() => navigate('/profile')} className="cursor-pointer">
                                    <Avatar className="h-9 w-9 border-2 border-yellow-400 shadow-md">
                                        {user.avatar ? <AvatarImage src={user.avatar} alt={user.username} /> : null}
                                        <AvatarFallback className="bg-gradient-to-br from-blue-600 to-yellow-400 text-white font-bold text-xs">
                                            {user.username.substring(0, 2).toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                </div>

                                {user.role === 'admin' && (
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => navigate('/admin')}
                                        className="text-yellow-400 hover:text-yellow-300 hidden md:flex h-9 w-9"
                                    >
                                        <Settings className="w-4 h-4" />
                                    </Button>
                                )}

                                <Button
                                    variant="ghost"
                                    onClick={handleLogout}
                                    className="text-yellow-400 hover:text-yellow-300 hidden lg:flex items-center gap-1 px-2 text-sm h-9"
                                    size="sm"
                                >
                                    <LogOut className="w-4 h-4" />
                                    <span className="hidden xl:inline">{t('nav.logout')}</span>
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button
                                    variant="ghost"
                                    onClick={() => navigate('/login')}
                                    className="text-yellow-300 hover:text-yellow-100 hidden sm:flex px-2 text-sm h-9"
                                    size="sm"
                                >
                                    {t('nav.login')}
                                </Button>
                                <Button
                                    onClick={() => navigate('/register')}
                                    className="bg-yellow-400 text-blue-900 hover:bg-yellow-300 px-2 text-sm h-9"
                                    size="sm"
                                >
                                    {t('nav.register')}
                                </Button>
                            </>
                        )}

                        {/* Mobile Menu Toggle */}
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="lg:hidden text-yellow-400 hover:text-yellow-300 h-9 w-9"
                        >
                            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </Button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden py-4 border-t border-yellow-400/30 bg-blue-900">
                        <div className="space-y-1">
                            {navItems.map((item) => (
                                <Button
                                    key={item.id}
                                    variant={isActive(item.path) ? 'default' : 'ghost'}
                                    onClick={() => {
                                        navigate(item.path);
                                        setMobileMenuOpen(false);
                                    }}
                                    className={`w-full justify-start ${
                                        isActive(item.path)
                                            ? 'bg-yellow-400 text-blue-900'
                                            : 'text-yellow-300 hover:bg-blue-800'
                                    }`}
                                >
                                    <item.icon className="w-5 h-5 mr-3" />
                                    {item.label}
                                </Button>
                            ))}

                            {isAuthenticated && user && (
                                <>
                                    <div className="border-t border-yellow-400/30 my-2"></div>
                                    <Button
                                        variant="ghost"
                                        onClick={() => {
                                            navigate('/profile');
                                            setMobileMenuOpen(false);
                                        }}
                                        className="w-full justify-start text-yellow-300 hover:bg-blue-800"
                                    >
                                        {t('nav.profile')}
                                    </Button>

                                    {user.role === 'admin' && (
                                        <Button
                                            variant="ghost"
                                            onClick={() => {
                                                navigate('/admin');
                                                setMobileMenuOpen(false);
                                            }}
                                            className="w-full justify-start text-yellow-300 hover:bg-blue-800"
                                        >
                                            <Settings className="w-5 h-5 mr-3" />
                                            {t('nav.admin')}
                                        </Button>
                                    )}

                                    <Button
                                        variant="ghost"
                                        onClick={() => {
                                            handleLogout();
                                            setMobileMenuOpen(false);
                                        }}
                                        className="w-full justify-start text-red-400 hover:bg-blue-800"
                                    >
                                        <LogOut className="w-5 h-5 mr-3" />
                                        {t('nav.logout')}
                                    </Button>
                                </>
                            )}

                            {!isAuthenticated && (
                                <>
                                    <div className="border-t border-yellow-400/30 my-2"></div>
                                    <Button
                                        variant="ghost"
                                        onClick={() => {
                                            navigate('/login');
                                            setMobileMenuOpen(false);
                                        }}
                                        className="w-full justify-start text-yellow-300 hover:bg-blue-800"
                                    >
                                        {t('nav.login')}
                                    </Button>
                                    <Button
                                        onClick={() => {
                                            navigate('/register');
                                            setMobileMenuOpen(false);
                                        }}
                                        className="w-full bg-yellow-400 text-blue-900 hover:bg-yellow-300"
                                    >
                                        {t('nav.register')}
                                    </Button>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Add custom scrollbar hide */}
            <style dangerouslySetInnerHTML={{__html: `
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}} />
        </nav>
    );
}
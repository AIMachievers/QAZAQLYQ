import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { useEffect } from 'react';
import './i18n';

import Navigation from './components/layout/Navigation';
import HomePage from './components/pages/HomePage';
import TraditionsPage from './components/pages/TraditonsPage';
import ProfilePage from './components/pages/ProfilePage';
import LoginPage from './components/pages/LoginPage';
import RegisterPage from './components/pages/RegisterPage';
import ArticleSubmitPage from './components/pages/ArticleSubmitPage';
import AdminPanel from './components/pages/AdminPanel';
import NotificationsPage from './components/pages/NotificationsPage';
import ProfileEditPage from './components/pages/ProfileEditPage';
import QuizPage from './components/pages/QuizPage';
import EventsPage from './components/pages/EventsPage';
import CommunityPage from './components/pages/CommunityPage';
import AIAssistantPage from './components/pages/AIAssistantPage';
import ForumTopicDetailPage from '@/components/pages/ForumTopicDetailPage';
import { useAuthStore } from './store/authStore';

const queryClient = new QueryClient();

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated } = useAuthStore();
    return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
}

// Admin Route Component
function AdminRoute({ children }: { children: React.ReactNode }) {
    const { user, isAuthenticated } = useAuthStore();
    return isAuthenticated && user?.role === 'admin' ? <>{children}</> : <Navigate to="/" />;
}

function App() {
    const { isAuthenticated, fetchProfile } = useAuthStore();

    useEffect(() => {
        if (isAuthenticated) {
            fetchProfile();
        }
    }, [isAuthenticated, fetchProfile]);

    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <div className="min-h-screen bg-gray-50">
                    <Navigation />
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/traditions" element={<TraditionsPage />} />
                        <Route path="/events" element={<EventsPage />} />
                        <Route path="/community" element={<CommunityPage />} />
                        <Route path="/quiz" element={<QuizPage />} />
                        <Route path="/ai-assistant" element={<AIAssistantPage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/community/topic/:id" element={<ForumTopicDetailPage />} />

                        <Route
                            path="/profile"
                            element={
                                <ProtectedRoute>
                                    <ProfilePage />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/profile/edit"
                            element={
                                <ProtectedRoute>
                                    <ProfileEditPage />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/notifications"
                            element={
                                <ProtectedRoute>
                                    <NotificationsPage />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/articles/submit"
                            element={
                                <ProtectedRoute>
                                    <ArticleSubmitPage />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/admin"
                            element={
                                <AdminRoute>
                                    <AdminPanel />
                                </AdminRoute>
                            }
                        />
                    </Routes>
                    <Toaster position="top-right" richColors />
                </div>
            </BrowserRouter>
        </QueryClientProvider>
    );
}

export default App;
import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { Card, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { Select } from '../ui/select';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { Camera, Save, X, User, Mail, Globe } from 'lucide-react';

export default function ProfileEditPage() {
    const { user, updateProfile } = useAuthStore();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [loading, setLoading] = useState(false);
    const [avatarPreview, setAvatarPreview] = useState(user?.avatar || '');

    const [formData, setFormData] = useState({
        username: user?.username || '',
        email: user?.email || '',
        first_name: user?.first_name || '',
        last_name: user?.last_name || '',
        bio: user?.bio || '',
        preferred_language: user?.preferred_language || 'en',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await updateProfile(formData);
            toast.success(t('profile.updateSuccess'));
            navigate('/profile');
        } catch (error: any) {
            toast.error(error.response?.data?.detail || t('profile.updateError'));
        } finally {
            setLoading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-3xl mx-auto px-4 py-8">
                <Card>
                    <CardContent className="p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h1 className="text-3xl font-bold text-blue-900">
                                {t('profile.editProfile')}
                            </h1>
                            <Button
                                variant="ghost"
                                onClick={() => navigate('/profile')}
                            >
                                <X className="w-5 h-5" />
                            </Button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Avatar */}
                            <div className="flex items-center gap-6">
                                <div className="relative">
                                    <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-blue-600 to-yellow-400 flex items-center justify-center text-white text-3xl font-bold">
                                        {avatarPreview ? (
                                            <img
                                                src={avatarPreview}
                                                alt="Avatar"
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            user.username.substring(0, 2).toUpperCase()
                                        )}
                                    </div>
                                    <label
                                        htmlFor="avatar-upload"
                                        className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700 transition-colors"
                                    >
                                        <Camera className="w-4 h-4" />
                                    </label>
                                    <input
                                        id="avatar-upload"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleAvatarChange}
                                        className="hidden"
                                    />
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-1">{t('profile.changeAvatar')}</h3>
                                    <p className="text-sm text-gray-600">
                                        {t('profile.avatarHint')}
                                    </p>
                                </div>
                            </div>

                            {/* Username */}
                            <div>
                                <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                                    <User className="w-4 h-4" />
                                    {t('auth.username')}
                                </label>
                                <Input
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                                    <Mail className="w-4 h-4" />
                                    {t('auth.email')}
                                </label>
                                <Input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* First & Last Name */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        {t('auth.firstName')}
                                    </label>
                                    <Input
                                        name="first_name"
                                        value={formData.first_name}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        {t('auth.lastName')}
                                    </label>
                                    <Input
                                        name="last_name"
                                        value={formData.last_name}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            {/* Bio */}
                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    {t('profile.bio')}
                                </label>
                                <Textarea
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    rows={4}
                                    placeholder={t('profile.bioPlaceholder')}
                                />
                            </div>

                            {/* Language Preference */}
                            <div>
                                <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                                    <Globe className="w-4 h-4" />
                                    {t('profile.preferredLanguage')}
                                </label>
                                <Select
                                    name="preferred_language"
                                    value={formData.preferred_language}
                                    onChange={handleChange}
                                >
                                    <option value="en">English</option>
                                    <option value="ru">Русский</option>
                                    <option value="kz">Қазақша</option>
                                </Select>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-4 pt-4">
                                <Button
                                    type="submit"
                                    className="flex-1 flex items-center justify-center gap-2"
                                    disabled={loading}
                                >
                                    <Save className="w-4 h-4" />
                                    {loading ? t('common.saving') : t('common.save')}
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => navigate('/profile')}
                                    className="flex-1"
                                >
                                    {t('common.cancel')}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
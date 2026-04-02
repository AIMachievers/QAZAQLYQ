
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { Select } from '../ui/select';
import { articlesService } from '@/services/articles';
import { useQuery } from '@tanstack/react-query';
import { traditionsService } from '@/services/traditions';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { Upload } from 'lucide-react';

export default function ArticleSubmitPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title_en: '',
        title_ru: '',
        title_kz: '',
        content_en: '',
        content_ru: '',
        content_kz: '',
        category_id: '',
    });
    const [images, setImages] = useState<File[]>([]);
    const [loading, setLoading] = useState(false);

    const { data: categories } = useQuery({
        queryKey: ['categories'],
        queryFn: () => traditionsService.getCategories(),
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setImages(Array.from(e.target.files));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const data = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
            if (value) data.append(key, value);
        });
        images.forEach((image, index) => {
            data.append('images', image);
        });

        try {
            await articlesService.create(data);
            toast.success('Article submitted for review!');
            navigate('/profile');
        } catch (error) {
            toast.error('Failed to submit article');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-3xl mx-auto px-4 py-8">
                <Card>
                    <CardContent className="p-8">
                        <h1 className="text-3xl font-bold mb-6">{t('articles.submit')}</h1>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Category */}
                            <div>
                                <label className="block text-sm font-medium mb-2">Category</label>
                                <Select
                                    name="category_id"
                                    value={formData.category_id}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select category...</option>
                                    {categories?.map((cat) => (
                                        <option key={cat.id} value={cat.id}>{cat.name_en}</option>
                                    ))}
                                </Select>
                            </div>

                            {/* Titles */}
                            <div className="space-y-4">
                                <h3 className="font-semibold">Title (at least one language required)</h3>
                                <div>
                                    <label className="block text-sm font-medium mb-2">English</label>
                                    <Input
                                        name="title_en"
                                        value={formData.title_en}
                                        onChange={handleChange}
                                        placeholder="Article title in English"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Русский</label>
                                    <Input
                                        name="title_ru"
                                        value={formData.title_ru}
                                        onChange={handleChange}
                                        placeholder="Название статьи на русском"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Қазақша</label>
                                    <Input
                                        name="title_kz"
                                        value={formData.title_kz}
                                        onChange={handleChange}
                                        placeholder="Мақала атауы қазақ тілінде"
                                    />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="space-y-4">
                                <h3 className="font-semibold">Content (at least one language required)</h3>
                                <div>
                                    <label className="block text-sm font-medium mb-2">English</label>
                                    <Textarea
                                        name="content_en"
                                        value={formData.content_en}
                                        onChange={handleChange}
                                        rows={8}
                                        placeholder="Write your article content in English..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Русский</label>
                                    <Textarea
                                        name="content_ru"
                                        value={formData.content_ru}
                                        onChange={handleChange}
                                        rows={8}
                                        placeholder="Напишите содержание статьи на русском..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Қазақша</label>
                                    <Textarea
                                        name="content_kz"
                                        value={formData.content_kz}
                                        onChange={handleChange}
                                        rows={8}
                                        placeholder="Мақала мазмұнын қазақ тілінде жазыңыз..."
                                    />
                                </div>
                            </div>

                            {/* Images */}
                            <div>
                                <label className="block text-sm font-medium mb-2">Upload Images (optional)</label>
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-600 cursor-pointer transition-colors">
                                    <input
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                        id="image-upload"
                                    />
                                    <label htmlFor="image-upload" className="cursor-pointer">
                                        <Upload className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                                        <p className="text-gray-600">Click to upload images</p>
                                        <p className="text-sm text-gray-500 mt-1">PNG, JPG up to 5MB each</p>
                                    </label>
                                </div>
                                {images.length > 0 && (
                                    <div className="mt-2 text-sm text-gray-600">
                                        {images.length} file(s) selected
                                    </div>
                                )}
                            </div>

                            {/* Submit */}
                            <div className="flex gap-4">
                                <Button type="submit" className="flex-1" disabled={loading}>
                                    {loading ? 'Submitting...' : 'Submit for Review'}
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => navigate('/profile')}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}


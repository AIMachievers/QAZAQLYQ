import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Select } from '../ui/select';
import { Badge } from '../ui/badge';
import { Heart, MessageCircle, Eye, Search } from 'lucide-react';
import { traditionsService } from '@/services/traditions';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import type { Tradition } from '@/types';

export default function TraditionsPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [season, setSeason] = useState('');

    // 🆕 Только из assets по title_en
    const getImageUrl = (titleEn: string): string => {

        return `/assets/${titleEn}.jpg`;
    };

    const { data: traditions, isLoading } = useQuery({
        queryKey: ['traditions', category, season, search],
        queryFn: () => traditionsService.getAll({
            category: category ? Number(category) : undefined,
            season,
            search
        }),
    });

    const { data: categories } = useQuery({
        queryKey: ['categories'],
        queryFn: () => traditionsService.getCategories(),
    });

    if (isLoading) return <div className="p-8 text-center">{t('common.loading')}</div>;

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h1 className="text-4xl font-bold mb-8 text-blue-900">{t('traditions.title')}</h1>

                {/* Filters */}
                <Card className="mb-8">
                    <CardContent className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <Input
                                    placeholder={t('traditions.search')}
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="pl-10"
                                />
                            </div>

                            <Select value={category} onChange={(e) => setCategory(e.target.value)}>
                                <option value="">{t('traditions.allCategories')}</option>
                                {categories?.map((cat) => (
                                    <option key={cat.id} value={cat.id}>{cat.name_en}</option>
                                ))}
                            </Select>

                            <Select value={season} onChange={(e) => setSeason(e.target.value)}>
                                <option value="">{t('traditions.allSeasons')}</option>
                                <option value="spring">{t('traditions.spring')}</option>
                                <option value="summer">{t('traditions.summer')}</option>
                                <option value="autumn">{t('traditions.autumn')}</option>
                                <option value="winter">{t('traditions.winter')}</option>
                            </Select>
                        </div>
                    </CardContent>
                </Card>

                {/* Traditions Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {traditions?.map((tradition: Tradition) => (
                        <Card
                            key={tradition.id}
                            className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                            onClick={() => navigate(`/traditions/${tradition.id}`)}
                        >
                            <div className="aspect-[4/3] overflow-hidden">
                                <img
                                    src={getImageUrl(tradition.title_en)}  // 🆕 Только title_en → assets
                                    alt={tradition.title_en}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = '/assets/Nauryz - Kazakh New Year.jpg';
                                    }}
                                />
                            </div>
                            <CardContent className="p-6">
                                <Badge className="mb-3">{tradition.category.name_en}</Badge>
                                <h3 className="text-xl font-semibold mb-2">{tradition.title_en}</h3>
                                <p className="text-gray-600 mb-4 line-clamp-2">{tradition.content_en}</p>

                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                    <div className="flex items-center gap-1">
                                        <Heart className="w-4 h-4" />
                                        <span>{tradition.likes_count}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <MessageCircle className="w-4 h-4" />
                                        <span>{tradition.comments_count}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Eye className="w-4 h-4" />
                                        <span>{tradition.views_count}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}

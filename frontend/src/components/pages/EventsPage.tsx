import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Select } from '../ui/select';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Calendar, MapPin, Users, Clock, Search } from 'lucide-react';
import { eventsService } from '@/services/events';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { useAuthStore } from '@/store/authStore';
import type { Event } from '@/types';

export default function EventsPage() {
    const { t } = useTranslation();
    const queryClient = useQueryClient();
    const { isAuthenticated } = useAuthStore();
    const [search, setSearch] = useState('');
    const [eventType, setEventType] = useState('');
    const [city, setCity] = useState('');

    // 🆕 Только из assets по title_en (как в TraditionsPage)
    const getImageUrl = (titleEn: string): string => {
        return `/assets/${titleEn}.jpg`;
    };

    const { data: events, isLoading } = useQuery({
        queryKey: ['events', eventType, city, search],
        queryFn: () => eventsService.getAll({
            event_type: eventType || undefined,
            city: city || undefined,
            search: search || undefined
        }),
    });

    const registerMutation = useMutation({
        mutationFn: (id: number) => eventsService.register(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['events'] });
            toast.success('Successfully registered for event!');
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.error || 'Registration failed');
        },
    });

    const unregisterMutation = useMutation({
        mutationFn: (id: number) => eventsService.unregister(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['events'] });
            toast.success('Unregistered from event');
        },
    });

    const handleRegisterToggle = (event: Event) => {
        if (!isAuthenticated) {
            toast.error('Please login to register for events');
            return;
        }

        if (event.is_registered) {
            unregisterMutation.mutate(event.id);
        } else {
            registerMutation.mutate(event.id);
        }
    };

    if (isLoading) return <div className="p-8 text-center">{t('common.loading')}</div>;

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2 text-blue-900">Cultural Events</h1>
                    <p className="text-gray-600">Discover and attend events celebrating Kazakh culture</p>
                </div>

                {/* Filters */}
                <Card className="mb-8">
                    <CardContent className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <Input
                                    placeholder="Search events..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="pl-10"
                                />
                            </div>

                            <Select value={eventType} onChange={(e) => setEventType(e.target.value)}>
                                <option value="">All Event Types</option>
                                <option value="festival">Festival</option>
                                <option value="exhibition">Exhibition</option>
                                <option value="workshop">Workshop</option>
                                <option value="performance">Performance</option>
                                <option value="conference">Conference</option>
                            </Select>

                            <Select value={city} onChange={(e) => setCity(e.target.value)}>
                                <option value="">All Cities</option>
                                <option value="almaty">Almaty</option>
                                <option value="astana">Astana</option>
                                <option value="shymkent">Shymkent</option>
                                <option value="taraz">Taraz</option>
                                <option value="karaganda">Karaganda</option>
                                <option value="aktobe">Aktobe</option>
                            </Select>
                        </div>
                    </CardContent>
                </Card>

                {/* Events Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {events?.map((event: Event) => (
                        <Card key={event.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                            {event.is_featured && (
                                <div className="bg-yellow-400 text-blue-900 text-center py-1 text-sm font-semibold">
                                    ⭐ Featured Event
                                </div>
                            )}
                            <div className="aspect-[16/9] overflow-hidden">
                                <img
                                    src={getImageUrl(event.title_en)}  // 🆕 Только assets по title_en!
                                    alt={event.title_en}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = '/assets/Betashar - Bride Face Revealing.jpg';
                                    }}
                                />
                            </div>
                            <CardContent className="p-6">
                                <Badge className="mb-3 capitalize">{event.event_type}</Badge>
                                <h3 className="text-xl font-semibold mb-3">{event.title_en}</h3>
                                <p className="text-gray-600 mb-4 line-clamp-2">{event.description_en}</p>

                                <div className="space-y-2 mb-4 text-sm">
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <Calendar className="w-4 h-4" />
                                        <span>{new Date(event.date).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <Clock className="w-4 h-4" />
                                        <span>{event.time}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <MapPin className="w-4 h-4" />
                                        <span>{event.location}, {event.city}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <Users className="w-4 h-4" />
                                        <span>{event.attendees_count} / {event.capacity} attending</span>
                                    </div>
                                </div>

                                <Button
                                    className="w-full"
                                    onClick={() => handleRegisterToggle(event)}
                                    disabled={event.is_full && !event.is_registered}
                                    variant={event.is_registered ? 'outline' : 'default'}
                                >
                                    {event.is_full && !event.is_registered
                                        ? 'Event Full'
                                        : event.is_registered
                                            ? 'Unregister'
                                            : 'Register'}
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {(!events || events.length === 0) && (
                    <div className="text-center py-12">
                        <p className="text-gray-600 text-lg">No events found</p>
                    </div>
                )}
            </div>
        </div>
    );
}

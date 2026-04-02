# backend/apps/traditions/management/commands/seed_extended.py
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from apps.traditions.models import Category, Tradition
from apps.events.models import Event
from datetime import datetime, timedelta

User = get_user_model()

class Command(BaseCommand):
    help = 'Добавляет расширенные тестовые данные'

    def handle(self, *args, **kwargs):
        self.stdout.write('🔄 Добавление расширенных данных...')

        admin = User.objects.filter(role='admin').first()
        if not admin:
            self.stdout.write(self.style.ERROR('Сначала выполните seed_db'))
            return

        categories = {
            'celebrations': Category.objects.get(slug='celebrations-festivals'),
            'family': Category.objects.get(slug='family-customs'),
            'cuisine': Category.objects.get(slug='national-cuisine'),
            'music': Category.objects.get(slug='music-dance'),
            'arts': Category.objects.get(slug='arts-crafts'),
        }

        # Больше традиций
        extended_traditions = [
            {
                'category': categories['celebrations'],
                'title_en': 'Kurban Ait - Festival of Sacrifice',
                'title_ru': 'Курбан Айт - Праздник жертвоприношения',
                'title_kz': 'Құрбан айт - Құрбандық мейрамы',
                'content_en': 'Kurban Ait is one of the most significant Islamic holidays celebrated by Kazakhs. Families gather to perform prayers, sacrifice livestock, and share meat with relatives and those in need.',
                'content_ru': 'Курбан Айт - один из самых значимых исламских праздников, отмечаемых казахами. Семьи собираются для молитв, жертвоприношения скота и раздачи мяса родственникам и нуждающимся.',
                'content_kz': 'Құрбан айт - қазақтар тойлайтын ең маңызды ислам мерекелерінің бірі.',
                'slug': 'kurban-ait-festival',
                'season': 'all',
                'popularity': 90,
                'views_count': 856,
                'status': 'approved'
            },
            {
                'category': categories['family'],
                'title_en': 'Tusau Kesu - First Steps Ceremony',
                'title_ru': 'Тұсау Кесу - Церемония первых шагов',
                'title_kz': 'Тұсау Кесу - Алғашқы қадам рәсімі',
                'content_en': 'Tusau Kesu is a traditional ceremony held when a child takes their first steps. A respected elder cuts a rope tied around the child\'s legs, symbolizing the removal of obstacles from their life path.',
                'content_ru': 'Тұсау Кесу - традиционная церемония, проводимая когда ребёнок делает первые шаги. Уважаемый старейшина разрезает верёвку, повязанную вокруг ног ребёнка.',
                'content_kz': 'Тұсау Кесу - бала алғашқы қадам басқанда өткізілетін дәстүрлі рәсім.',
                'slug': 'tusau-kesu-ceremony',
                'season': 'all',
                'popularity': 75,
                'views_count': 634,
                'status': 'approved'
            },
            {
                'category': categories['cuisine'],
                'title_en': 'Kuyrdak - Traditional Meat Dish',
                'title_ru': 'Куырдак - Традиционное мясное блюдо',
                'title_kz': 'Қуырдақ - Дәстүрлі ет тағамы',
                'content_en': 'Kuyrdak is a hearty dish made from freshly slaughtered meat, typically sheep or horse, fried with onions and potatoes. It\'s often prepared during special occasions and celebrations.',
                'content_ru': 'Куырдак - сытное блюдо из свежезабитого мяса, обычно баранины или конины, жареное с луком и картофелем.',
                'content_kz': 'Қуырдақ - жаңа сойылған еттен, әдетте қой немесе жылқы етінен дайындалатын нәрлі тағам.',
                'slug': 'kuyrdak-meat-dish',
                'season': 'all',
                'popularity': 80,
                'views_count': 1245,
                'status': 'approved'
            },
            {
                'category': categories['music'],
                'title_en': 'Dombra - National String Instrument',
                'title_ru': 'Домбра - Национальный струнный инструмент',
                'title_kz': 'Домбыра - Ұлттық ішекті аспап',
                'content_en': 'The dombra is a two-stringed lute that is the symbol of Kazakh music. It has a pear-shaped body and produces melodious sounds that accompany traditional songs and stories.',
                'content_ru': 'Домбра - двухструнный щипковый инструмент, являющийся символом казахской музыки.',
                'content_kz': 'Домбыра - қазақ музыкасының символы болып табылатын екі ішекті аспап.',
                'slug': 'dombra-instrument',
                'season': 'all',
                'popularity': 88,
                'views_count': 978,
                'status': 'approved'
            },
            {
                'category': categories['arts'],
                'title_en': 'Shyrdak - Felt Carpet Art',
                'title_ru': 'Ширдак - Войлочные ковры',
                'title_kz': 'Сырдақ - Киіз кілемдер',
                'content_en': 'Shyrdak is a traditional Kazakh felt carpet made using a mosaic technique. Pieces of colored felt are sewn together to create intricate geometric patterns.',
                'content_ru': 'Ширдак - традиционный казахский войлочный ковёр, изготовленный мозаичной техникой.',
                'content_kz': 'Сырдақ - мозаика техникасымен жасалған дәстүрлі қазақ киіз кілемі.',
                'slug': 'shyrdak-felt-carpet',
                'season': 'all',
                'popularity': 65,
                'views_count': 543,
                'status': 'approved'
            },
            {
                'category': categories['family'],
                'title_en': 'Kyrkynan Shygaru - 40-Day Ceremony',
                'title_ru': 'Қырқынан шығару - Церемония 40 дней',
                'title_kz': 'Қырқынан шығару - 40 күндік рәсім',
                'content_en': 'This ceremony is held on the 40th day after a child\'s birth. The baby is bathed in water with 40 silver coins, symbolizing health, wealth, and protection.',
                'content_ru': 'Эта церемония проводится на 40-й день после рождения ребёнка. Младенца купают в воде с 40 серебряными монетами.',
                'content_kz': 'Бұл рәсім бала туғаннан кейін 40-шы күні өткізіледі.',
                'slug': 'kyrkynan-shygaru',
                'season': 'all',
                'popularity': 70,
                'views_count': 445,
                'status': 'approved'
            },
            {
                'category': categories['celebrations'],
                'title_en': 'Aitys - Poetry Competition',
                'title_ru': 'Айтыс - Состязание акынов',
                'title_kz': 'Айтыс - Ақындар жарысы',
                'content_en': 'Aitys is a traditional improvised poetry competition where two akyns (poet-singers) engage in a musical duel, creating verses on the spot.',
                'content_ru': 'Айтыс - традиционное импровизированное состязание акынов, где два поэта-певца соревнуются в музыкальном поединке.',
                'content_kz': 'Айтыс - екі ақынның музыкалық күреске түсетін дәстүрлі импровизациялық жарысы.',
                'slug': 'aitys-poetry-competition',
                'season': 'all',
                'popularity': 77,
                'views_count': 789,
                'status': 'approved'
            },
            {
                'category': categories['cuisine'],
                'title_en': 'Baursak - Fried Dough',
                'title_ru': 'Баурсак - Жареное тесто',
                'title_kz': 'Бауырсақ - Қуырылған нан',
                'content_en': 'Baursak is a traditional fried dough that is served at celebrations and special occasions. These golden, puffy treats symbolize prosperity and hospitality.',
                'content_ru': 'Баурсак - традиционное жареное тесто, подаваемое на празднования. Эти золотистые угощения символизируют процветание.',
                'content_kz': 'Бауырсақ - мерекелерде берілетін дәстүрлі қуырылған нан.',
                'slug': 'baursak-fried-dough',
                'season': 'all',
                'popularity': 92,
                'views_count': 1567,
                'status': 'pending'
            },
        ]

        for trad_data in extended_traditions:
            Tradition.objects.get_or_create(
                slug=trad_data['slug'],
                defaults=trad_data
            )
            self.stdout.write(f'  ✓ Added: {trad_data["title_en"]}')

        # Больше событий
        extended_events = [
            {
                'title_en': 'Traditional Dombra Concert',
                'title_ru': 'Концерт традиционной домбры',
                'title_kz': 'Дәстүрлі домбыра концерті',
                'description_en': 'Experience the melodious sounds of the national instrument performed by master musicians.',
                'description_ru': 'Испытайте мелодичные звуки национального инструмента в исполнении мастеров.',
                'description_kz': 'Шебер музыканттардың орындауындағы ұлттық аспаптың әсем дыбыстарын тыңдаңыз.',
                'event_type': 'performance',
                'date': (datetime.now() + timedelta(days=20)).date(),
                'time': '19:00:00',
                'city': 'almaty',
                'location': 'Kazakh State Philharmonic',
                'main_image': 'https://via.placeholder.com/800x450',
                'capacity': 300,
                'is_featured': True,
                'created_by': admin,
                'status': 'approved'
            },
            {
                'title_en': 'Felt Making Workshop',
                'title_ru': 'Мастер-класс по валянию',
                'title_kz': 'Киіз жасау шеберханасы',
                'description_en': 'Learn the ancient art of felt making and create your own traditional Kazakh carpet.',
                'description_ru': 'Изучите древнее искусство валяния и создайте свой традиционный казахский ковёр.',
                'description_kz': 'Ежелгі киіз жасау өнерін үйреніп, өз дәстүрлі қазақ кілеміңізді жасаңыз.',
                'event_type': 'workshop',
                'date': (datetime.now() + timedelta(days=10)).date(),
                'time': '10:00:00',
                'city': 'astana',
                'location': 'Crafts Center',
                'main_image': 'https://via.placeholder.com/800x450',
                'capacity': 25,
                'is_featured': False,
                'created_by': admin,
                'status': 'approved'
            },
            {
                'title_en': 'Kurban Ait Celebration',
                'title_ru': 'Празднование Курбан Айт',
                'title_kz': 'Құрбан айт тойы',
                'description_en': 'Join the community celebration of Kurban Ait with prayers, traditional food, and cultural activities.',
                'description_ru': 'Присоединяйтесь к празднованию Курбан Айт с молитвами, традиционной едой и культурными мероприятиями.',
                'description_kz': 'Намаз, дәстүрлі тағам және мәдени іс-шаралармен Құрбан айт тойына қосылыңыз.',
                'event_type': 'festival',
                'date': (datetime.now() + timedelta(days=45)).date(),
                'time': '09:00:00',
                'city': 'shymkent',
                'location': 'Central Mosque Square',
                'main_image': 'https://via.placeholder.com/800x450',
                'capacity': 2000,
                'is_featured': True,
                'created_by': admin,
                'status': 'pending'
            },
            {
                'title_en': 'Kazakh Cuisine Festival',
                'title_ru': 'Фестиваль казахской кухни',
                'title_kz': 'Қазақ тағамдары фестивалі',
                'description_en': 'Taste traditional dishes from different regions of Kazakhstan and learn cooking secrets from local chefs.',
                'description_ru': 'Попробуйте традиционные блюда из разных регионов Казахстана и изучите кулинарные секреты.',
                'description_kz': 'Қазақстанның әртүрлі аймақтарының дәстүрлі тағамдарын дәміңіз.',
                'event_type': 'festival',
                'date': (datetime.now() + timedelta(days=35)).date(),
                'time': '12:00:00',
                'city': 'almaty',
                'location': 'Kok-Tobe Park',
                'main_image': 'https://via.placeholder.com/800x450',
                'capacity': 1000,
                'is_featured': False,
                'created_by': admin,
                'status': 'approved'
            },
        ]

        for event_data in extended_events:
            Event.objects.get_or_create(
                title_en=event_data['title_en'],
                defaults=event_data
            )
            self.stdout.write(f'  ✓ Added event: {event_data["title_en"]}')

        self.stdout.write(self.style.SUCCESS('\n✅ Расширенные данные добавлены!'))
        self.stdout.write(f'  • Традиций: {Tradition.objects.count()}')
        self.stdout.write(f'  • Событий: {Event.objects.count()}')
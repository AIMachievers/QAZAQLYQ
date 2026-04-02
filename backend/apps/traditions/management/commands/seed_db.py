from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from apps.traditions.models import Category, Tradition
from apps.events.models import Event
from apps.articles.models import Article
from datetime import datetime, timedelta

User = get_user_model()


class Command(BaseCommand):
    help = 'Заполняет базу данных тестовыми данными'

    def handle(self, *args, **kwargs):
        self.stdout.write('🔄 Начинаем заполнение базы данных...')

        # Создаем пользователей
        self.stdout.write('👤 Создаем пользователей...')

        # Super Admin
        super_admin, created = User.objects.get_or_create(
            username='superadmin',
            email='superadmin@qazaqlyq.kz',
            defaults={
                'role': 'super_admin',
                'status': 'approved',
                'is_staff': True,
                'is_superuser': True,
                'first_name': 'Super',
                'last_name': 'Admin',
            }
        )
        if created:
            super_admin.set_password('admin123')
            super_admin.save()
            self.stdout.write('  ✓ Super Admin создан')

        # Admin
        admin, created = User.objects.get_or_create(
            username='admin',
            email='admin@qazaqlyq.kz',
            defaults={
                'role': 'admin',
                'status': 'approved',
                'is_staff': True,
                'first_name': 'Admin',
                'last_name': 'User',
            }
        )
        if created:
            admin.set_password('admin123')
            admin.save()
            self.stdout.write('  ✓ Admin создан')

        # Moderator
        moderator, created = User.objects.get_or_create(
            username='moderator',
            email='moderator@qazaqlyq.kz',
            defaults={
                'role': 'moderator',
                'status': 'approved',
                'first_name': 'Moderator',
                'last_name': 'User',
            }
        )
        if created:
            moderator.set_password('mod123')
            moderator.save()
            self.stdout.write('  ✓ Moderator создан')

        # Regular User
        user, created = User.objects.get_or_create(
            username='user',
            email='user@example.com',
            defaults={
                'role': 'user',
                'status': 'approved',
                'first_name': 'Test',
                'last_name': 'User',
                'bio': 'Lover of Kazakh culture and traditions',
            }
        )
        if created:
            user.set_password('user123')
            user.save()
            self.stdout.write('  ✓ Regular User создан')

        # Создаем категории
        self.stdout.write('📁 Создаем категории...')
        categories_data = [
            {
                'name_en': 'Celebrations & Festivals',
                'name_ru': 'Праздники и фестивали',
                'name_kz': 'Мерекелер мен фестивальдар',
                'slug': 'celebrations-festivals',
                'icon': '🎉'
            },
            {
                'name_en': 'Family Customs',
                'name_ru': 'Семейные традиции',
                'name_kz': 'Отбасылық дәстүрлер',
                'slug': 'family-customs',
                'icon': '👨‍👩‍👧‍👦'
            },
            {
                'name_en': 'National Cuisine',
                'name_ru': 'Национальная кухня',
                'name_kz': 'Ұлттық тағамдар',
                'slug': 'national-cuisine',
                'icon': '🍖'
            },
            {
                'name_en': 'Music & Dance',
                'name_ru': 'Музыка и танцы',
                'name_kz': 'Музыка және би',
                'slug': 'music-dance',
                'icon': '🎵'
            },
            {
                'name_en': 'Arts & Crafts',
                'name_ru': 'Декоративно-прикладное искусство',
                'name_kz': 'Қолөнер',
                'slug': 'arts-crafts',
                'icon': '🎨'
            },
        ]

        categories = {}
        for cat_data in categories_data:
            cat, created = Category.objects.get_or_create(
                slug=cat_data['slug'],
                defaults=cat_data
            )
            categories[cat_data['slug']] = cat
            if created:
                self.stdout.write(f'  ✓ Категория создана: {cat.name_en}')

        # Создаем традиции (approved by default)
        self.stdout.write('📚 Создаем традиции...')
        traditions_data = [
            {
                'category': categories['celebrations-festivals'],
                'title_en': 'Nauryz - Kazakh New Year',
                'title_ru': 'Наурыз - Казахский Новый Год',
                'title_kz': 'Наурыз - Қазақ жаңа жылы',
                'content_en': 'Nauryz is the most important holiday in Kazakhstan, celebrated on March 21st, marking the spring equinox and the beginning of a new year according to the Persian calendar. The celebration includes various rituals, traditional games, and the preparation of special dishes like Nauryz kozhe.',
                'content_ru': 'Наурыз - самый важный праздник в Казахстане, отмечаемый 21 марта, знаменующий весеннее равноденствие и начало нового года по персидскому календарю. Празднование включает различные ритуалы, традиционные игры и приготовление особых блюд.',
                'content_kz': 'Наурыз - Қазақстандағы ең маңызды мереке, 21 наурызда тойланады, көктемгі теңелу мен парсы күнтізбесі бойынша жаңа жылдың басталуын белгілейді.',
                'slug': 'nauryz-kazakh-new-year',
                'season': 'spring',
                'popularity': 100,
                'views_count': 1250,
                'status': 'approved'
            },
            {
                'category': categories['family-customs'],
                'title_en': 'Betashar - Bride Face Revealing',
                'title_ru': 'Беташар - Обряд открытия лица невесты',
                'title_kz': 'Беташар - Қалыңдықтың бетін ашу рәсімі',
                'content_en': 'Betashar is a traditional Kazakh wedding ceremony where the bride\'s face is revealed to her new family. An akyn performs songs introducing the bride to her in-laws, describing their roles and the respect she should show them.',
                'content_ru': 'Беташар - традиционная казахская свадебная церемония, где лицо невесты открывается её новой семье. Акын исполняет песни, представляя невесту её родственникам мужа.',
                'content_kz': 'Беташар - қалыңдықтың бетін жаңа отбасына ашатын дәстүрлі қазақ үйлену рәсімі.',
                'slug': 'betashar-bride-ceremony',
                'season': 'all',
                'popularity': 85,
                'views_count': 890,
                'status': 'approved'
            },
            {
                'category': categories['national-cuisine'],
                'title_en': 'Beshbarmak - National Dish',
                'title_ru': 'Бешбармак - Национальное блюдо',
                'title_kz': 'Бесбармақ - Ұлттық тағам',
                'content_en': 'Beshbarmak, meaning "five fingers" in Kazakh, is the national dish of Kazakhstan. It consists of boiled meat served over flat noodles with onions and broth. Traditionally eaten with hands, this dish is served at important celebrations.',
                'content_ru': 'Бешбармак, что означает "пять пальцев" на казахском языке, является национальным блюдом Казахстана. Оно состоит из вареного мяса, подаваемого на плоской лапше с луком и бульоном.',
                'content_kz': 'Бесбармақ, қазақ тілінде "бес саусақ" дегенді білдіреді, Қазақстанның ұлттық тағамы болып табылады.',
                'slug': 'beshbarmak-national-dish',
                'season': 'all',
                'popularity': 95,
                'views_count': 2100,
                'status': 'approved'
            },
            {
                'category': categories['music-dance'],
                'title_en': 'Kobyz - Traditional Instrument',
                'title_ru': 'Кобыз - Традиционный инструмент',
                'title_kz': 'Қобыз - Дәстүрлі аспап',
                'content_en': 'The kobyz is an ancient Kazakh string instrument with rich spiritual significance. Carved from a single piece of wood, it produces haunting sounds believed to have healing properties.',
                'content_ru': 'Кобыз - древний казахский струнный инструмент с богатым духовным значением. Вырезанный из цельного куска дерева, он издает завораживающие звуки.',
                'content_kz': 'Қобыз - бай рухани мәні бар ежелгі қазақ ішекті аспап.',
                'slug': 'kobyz-traditional-instrument',
                'season': 'all',
                'popularity': 70,
                'views_count': 650,
                'status': 'approved'
            },
            {
                'category': categories['arts-crafts'],
                'title_en': 'Syrmak - Felt Carpet',
                'title_ru': 'Сырмак - Войлочный ковёр',
                'title_kz': 'Сырмақ - Киіз кілем',
                'content_en': 'Syrmak is a traditional Kazakh felt carpet made using ancient techniques. Created by sewing together pieces of colored felt in intricate geometric patterns.',
                'content_ru': 'Сырмак - традиционный казахский войлочный ковёр, изготовленный по древним технологиям.',
                'content_kz': 'Сырмақ - ежелгі технология бойынша жасалған дәстүрлі қазақ киіз кілемі.',
                'slug': 'syrmak-felt-carpet',
                'season': 'all',
                'popularity': 60,
                'views_count': 520,
                'status': 'approved'
            },
            {
                'category': categories['celebrations-festivals'],
                'title_en': 'Kokpar - Horseback Wrestling',
                'title_ru': 'Көкпар - Конное состязание',
                'title_kz': 'Көкпар - Ат үстіндегі жарыс',
                'content_en': 'Kokpar is a traditional Central Asian sport played on horseback. Riders compete to grab a goat carcass and place it in the opposing team\'s goal. This ancient game demonstrates horsemanship and strength.',
                'content_ru': 'Көкпар - традиционный центральноазиатский вид спорта на лошадях. Всадники соревнуются, чтобы схватить тушу козла и поместить её в ворота противоположной команды.',
                'content_kz': 'Көкпар - ат үстінде ойналатын дәстүрлі орталық азиялық спорт түрі.',
                'slug': 'kokpar-horseback-wrestling',
                'season': 'summer',
                'popularity': 80,
                'views_count': 920,
                'status': 'approved'
            },
        ]

        for trad_data in traditions_data:
            Tradition.objects.get_or_create(
                slug=trad_data['slug'],
                defaults=trad_data
            )
            self.stdout.write(f'  ✓ Традиция создана: {trad_data["title_en"]}')

        # Создаем события (approved by default)
        self.stdout.write('📅 Создаем события...')
        events_data = [
            {
                'title_en': 'Nauryz Festival 2025',
                'title_ru': 'Фестиваль Наурыз 2025',
                'title_kz': 'Наурыз мерекесі 2025',
                'description_en': 'Join us for the grand Nauryz celebration with traditional music, dance, and cuisine!',
                'description_ru': 'Присоединяйтесь к празднованию Наурыза с традиционной музыкой, танцами и кухней!',
                'description_kz': 'Дәстүрлі музыка, би және тағаммен Наурыз тойына қосылыңыз!',
                'event_type': 'festival',
                'date': (datetime.now() + timedelta(days=90)).date(),
                'time': '10:00:00',
                'city': 'almaty',
                'location': 'Central Park',
                'main_image': 'https://via.placeholder.com/800x450',
                'capacity': 5000,
                'is_featured': True,
                'created_by': moderator,
                'status': 'approved'
            },
            {
                'title_en': 'Traditional Craft Workshop',
                'title_ru': 'Мастер-класс по традиционным ремёслам',
                'title_kz': 'Дәстүрлі қолөнер шеберханасы',
                'description_en': 'Learn to create traditional Kazakh crafts including syrmak and felt making.',
                'description_ru': 'Научитесь создавать традиционные казахские изделия.',
                'description_kz': 'Дәстүрлі қазақ қолөнерін жасауды үйреніңіз.',
                'event_type': 'workshop',
                'date': (datetime.now() + timedelta(days=30)).date(),
                'time': '14:00:00',
                'city': 'astana',
                'location': 'Cultural Center',
                'main_image': 'https://via.placeholder.com/800x450',
                'capacity': 50,
                'is_featured': False,
                'created_by': moderator,
                'status': 'approved'
            },
            {
                'title_en': 'Kobyz Concert',
                'title_ru': 'Концерт Кобыза',
                'title_kz': 'Қобыз концерті',
                'description_en': 'Experience the mystical sounds of the traditional kobyz instrument.',
                'description_ru': 'Насладитесь мистическими звуками традиционного кобыза.',
                'description_kz': 'Дәстүрлі қобыз аспабының мистикалық үндерін тыңдаңыз.',
                'event_type': 'performance',
                'date': (datetime.now() + timedelta(days=45)).date(),
                'time': '19:00:00',
                'city': 'almaty',
                'location': 'Philharmonic Hall',
                'main_image': 'https://via.placeholder.com/800x450',
                'capacity': 300,
                'is_featured': True,
                'created_by': admin,
                'status': 'approved'
            },
            {
                'title_en': 'Kazakh Cuisine Festival',
                'title_ru': 'Фестиваль казахской кухни',
                'title_kz': 'Қазақ тағамдары фестивалі',
                'description_en': 'Taste traditional dishes from different regions of Kazakhstan.',
                'description_ru': 'Попробуйте традиционные блюда из разных регионов Казахстана.',
                'description_kz': 'Қазақстанның әртүрлі аймақтарының дәстүрлі тағамдарын дәміңіз.',
                'event_type': 'festival',
                'date': (datetime.now() + timedelta(days=60)).date(),
                'time': '12:00:00',
                'city': 'shymkent',
                'location': 'City Square',
                'main_image': 'https://via.placeholder.com/800x450',
                'capacity': 1000,
                'is_featured': False,
                'created_by': moderator,
                'status': 'approved'
            },
            {
                'title_en': 'Betashar Traditional Wedding Ceremony',
                'title_ru': 'Традиционная свадебная церемония Беташар',
                'title_kz': 'Беташар дәстүрлі үйлену рәсімі',
                'description_en': 'Witness an authentic Betashar ceremony demonstration.',
                'description_ru': 'Посмотрите аутентичную демонстрацию церемонии Беташар.',
                'description_kz': 'Беташар рәсімінің шынайы көрінісін көріңіз.',
                'event_type': 'performance',
                'date': (datetime.now() + timedelta(days=75)).date(),
                'time': '16:00:00',
                'city': 'astana',
                'location': 'Heritage Center',
                'main_image': 'https://via.placeholder.com/800x450',
                'capacity': 200,
                'is_featured': True,
                'created_by': admin,
                'status': 'approved'
            },
            {
                'title_en': 'Kokpar Championship',
                'title_ru': 'Чемпионат по Көкпару',
                'title_kz': 'Көкпар чемпионаты',
                'description_en': 'Watch the exciting traditional horseback sport of Kokpar.',
                'description_ru': 'Наблюдайте за захватывающим традиционным конным спортом Көкпар.',
                'description_kz': 'Көкпардың қызықты дәстүрлі ат спортын тамашалаңыз.',
                'event_type': 'festival',
                'date': (datetime.now() + timedelta(days=120)).date(),
                'time': '11:00:00',
                'city': 'taraz',
                'location': 'Hippodrome',
                'main_image': 'https://via.placeholder.com/800x450',
                'capacity': 2000,
                'is_featured': False,
                'created_by': moderator,
                'status': 'approved'
            },
        ]

        for event_data in events_data:
            Event.objects.get_or_create(
                title_en=event_data['title_en'],
                defaults=event_data
            )
            self.stdout.write(f'  ✓ Событие создано: {event_data["title_en"]}')

        # Создаем примеры статей (pending для пользователя)
        self.stdout.write('📝 Создаем статьи...')
        Article.objects.get_or_create(
            title_en='The History of Kazakh Yurts',
            defaults={
                'author': user,
                'category': categories['arts-crafts'],
                'title_ru': 'История казахских юрт',
                'title_kz': 'Қазақ киіз үйлерінің тарихы',
                'content_en': 'The yurt has been the traditional dwelling of nomadic Kazakh people for centuries...',
                'content_ru': 'Юрта была традиционным жилищем кочевых казахов на протяжении веков...',
                'content_kz': 'Киіз үй ғасырлар бойы көшпелі қазақ халқының дәстүрлі тұрғын үйі болды...',
                'status': 'pending',
                'views_count': 0
            }
        )

        self.stdout.write(self.style.SUCCESS('\n✅ База данных успешно заполнена!'))
        self.stdout.write('')
        self.stdout.write('🔐 Учётные данные:')
        self.stdout.write('   Super Admin: superadmin@qazaqlyq.kz / admin123')
        self.stdout.write('   Admin:       admin@qazaqlyq.kz / admin123')
        self.stdout.write('   Moderator:   moderator@qazaqlyq.kz / mod123')
        self.stdout.write('   User:        user@example.com / user123')
        self.stdout.write('')
        self.stdout.write(f'  • Традиций (approved): {Tradition.objects.filter(status="approved").count()}')
        self.stdout.write(f'  • Событий (approved): {Event.objects.filter(status="approved").count()}')
        self.stdout.write(f'  • Статей (pending): {Article.objects.filter(status="pending").count()}')
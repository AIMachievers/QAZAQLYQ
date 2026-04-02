from django.core.management.base import BaseCommand
from apps.achievements.models import QuizCategory, Quiz, QuizQuestion


class Command(BaseCommand):
    help = 'Заполняет базу данных квизами'

    def handle(self, *args, **kwargs):
        self.stdout.write('🎮 Создаем квизы...')

        # Категории
        categories = {
            'traditions': QuizCategory.objects.get_or_create(
                slug='traditions',
                defaults={
                    'name_en': 'Traditions & Customs',
                    'name_ru': 'Традиции и обычаи',
                    'name_kz': 'Дәстүрлер мен әдет-ғұрыптар',
                    'icon': '🎭',
                    'description_en': 'Test your knowledge about Kazakh traditions',
                    'description_ru': 'Проверьте знания о казахских традициях',
                    'description_kz': 'Қазақ дәстүрлері туралы білімді тексеріңіз',
                    'order': 1
                }
            )[0],
            'history': QuizCategory.objects.get_or_create(
                slug='history',
                defaults={
                    'name_en': 'History & Culture',
                    'name_ru': 'История и культура',
                    'name_kz': 'Тарих және мәдениет',
                    'icon': '📜',
                    'order': 2
                }
            )[0],
            'cuisine': QuizCategory.objects.get_or_create(
                slug='cuisine',
                defaults={
                    'name_en': 'National Cuisine',
                    'name_ru': 'Национальная кухня',
                    'name_kz': 'Ұлттық тағамдар',
                    'icon': '🍖',
                    'order': 3
                }
            )[0],
            'music': QuizCategory.objects.get_or_create(
                slug='music',
                defaults={
                    'name_en': 'Music & Dance',
                    'name_ru': 'Музыка и танцы',
                    'name_kz': 'Музыка және би',
                    'icon': '🎵',
                    'order': 4
                }
            )[0],
        }

        # ===== КВИЗ 1: NAURYZ =====
        quiz_nauryz = Quiz.objects.get_or_create(
            slug='nauryz-traditions',
            defaults={
                'category': categories['traditions'],
                'title_en': 'Nauryz Traditions',
                'title_ru': 'Традиции Наурыза',
                'title_kz': 'Наурыз дәстүрлері',
                'description_en': 'Test your knowledge about the Kazakh New Year celebration',
                'description_ru': 'Проверьте знания о казахском Новом годе',
                'description_kz': 'Қазақ жаңа жылы туралы білімді тексеріңіз',
                'difficulty': 'easy',
                'time_limit': 180,
                'order': 1
            }
        )[0]

        nauryz_questions = [
            {
                'question_en': 'When is Nauryz celebrated?',
                'question_ru': 'Когда отмечается Наурыз?',
                'question_kz': 'Наурыз қашан тойланады?',
                'options_en': ['March 21', 'January 1', 'December 31', 'April 15'],
                'options_ru': ['21 марта', '1 января', '31 декабря', '15 апреля'],
                'options_kz': ['21 наурыз', '1 қаңтар', '31 желтоқсан', '15 сәуір'],
                'correct_answer': 0,
                'explanation_en': 'Nauryz is celebrated on March 21, marking the spring equinox.',
                'explanation_ru': 'Наурыз отмечается 21 марта, знаменуя весеннее равноденствие.',
                'explanation_kz': 'Наурыз 21 наурызда тойланады, көктемгі теңелу күні.',
                'order': 1
            },
            {
                'question_en': 'What is the traditional Nauryz dish called?',
                'question_ru': 'Как называется традиционное блюдо Наурыза?',
                'question_kz': 'Наурыздың дәстүрлі тағамын не дейді?',
                'options_en': ['Nauryz kozhe', 'Beshbarmak', 'Kuyrdak', 'Baursak'],
                'options_ru': ['Наурыз көже', 'Бешбармак', 'Куырдак', 'Баурсак'],
                'options_kz': ['Наурыз көже', 'Бесбармақ', 'Қуырдақ', 'Бауырсақ'],
                'correct_answer': 0,
                'explanation_en': 'Nauryz kozhe is a special drink made with 7 ingredients symbolizing prosperity.',
                'explanation_ru': 'Наурыз көже - особый напиток из 7 ингредиентов, символизирующий благополучие.',
                'explanation_kz': 'Наурыз көже - 7 ингредиенттен жасалған, өркендеуді білдіретін ерекше сусын.',
                'order': 2
            },
            {
                'question_en': 'How many ingredients are traditionally used in Nauryz kozhe?',
                'question_ru': 'Сколько ингредиентов традиционно используется в Наурыз көже?',
                'question_kz': 'Наурыз көжеде дәстүрлі түрде неше ингредиент қолданылады?',
                'options_en': ['7', '5', '3', '9'],
                'options_ru': ['7', '5', '3', '9'],
                'options_kz': ['7', '5', '3', '9'],
                'correct_answer': 0,
                'explanation_en': '7 ingredients represent the seven elements of life.',
                'explanation_ru': '7 ингредиентов представляют семь элементов жизни.',
                'explanation_kz': '7 ингредиент өмірдің жеті элементін білдіреді.',
                'order': 3
            },
            {
                'question_en': 'What does Nauryz symbolize?',
                'question_ru': 'Что символизирует Наурыз?',
                'question_kz': 'Наурыз нені білдіреді?',
                'options_en': ['Renewal and rebirth', 'Harvest', 'Winter solstice', 'Independence'],
                'options_ru': ['Обновление и возрождение', 'Урожай', 'Зимнее солнцестояние', 'Независимость'],
                'options_kz': ['Жаңару және қайта туу', 'Өнім жинау', 'Қысқы күн тоғысы', 'Тәуелсіздік'],
                'correct_answer': 0,
                'explanation_en': 'Nauryz marks the beginning of spring and symbolizes renewal.',
                'explanation_ru': 'Наурыз знаменует начало весны и символизирует обновление.',
                'explanation_kz': 'Наурыз көктемнің басталуын белгілейді және жаңаруды білдіреді.',
                'order': 4
            },
            {
                'question_en': 'What is the traditional Nauryz greeting?',
                'question_ru': 'Каково традиционное приветствие Наурыза?',
                'question_kz': 'Наурыздың дәстүрлі амандасуы қандай?',
                'options_en': ['Ulys Kuni', 'Nauryz Merekengiz Kutty Bolsyn', 'Salem', 'Salam'],
                'options_ru': ['Улыс Куни', 'Наурыз мейрамыңыз құтты болсын', 'Салем', 'Салам'],
                'options_kz': ['Ұлыс күні', 'Наурыз мейрамыңыз құтты болсын', 'Сәлем', 'Салам'],
                'correct_answer': 1,
                'explanation_en': '"Nauryz Merekengiz Kutty Bolsyn" means "Happy Nauryz to you".',
                'explanation_ru': '"Наурыз мейрамыңыз құтты болсын" означает "Счастливого Наурыза".',
                'explanation_kz': '"Наурыз мейрамыңыз құтты болсын" "Сізге бақытты Наурыз" дегенді білдіреді.',
                'order': 5
            }
        ]

        for q_data in nauryz_questions:
            QuizQuestion.objects.get_or_create(
                quiz=quiz_nauryz,
                order=q_data['order'],
                defaults=q_data
            )

        # ===== КВИЗ 2: BESHBARMAK =====
        quiz_cuisine = Quiz.objects.get_or_create(
            slug='kazakh-cuisine-basics',
            defaults={
                'category': categories['cuisine'],
                'title_en': 'Kazakh Cuisine Basics',
                'title_ru': 'Основы казахской кухни',
                'title_kz': 'Қазақ тағамының негіздері',
                'description_en': 'How well do you know traditional Kazakh dishes?',
                'description_ru': 'Насколько хорошо вы знаете традиционные казахские блюда?',
                'description_kz': 'Дәстүрлі қазақ тағамдарын қаншалықты білесіз?',
                'difficulty': 'easy',
                'time_limit': 240,
                'order': 2
            }
        )[0]

        cuisine_questions = [
            {
                'question_en': 'What does "Beshbarmak" literally mean?',
                'question_ru': 'Что буквально означает "Бешбармак"?',
                'question_kz': '"Бесбармақ" сөзбе-сөз не дегенді білдіреді?',
                'options_en': ['Five fingers', 'Five dishes', 'Five friends', 'Five hours'],
                'options_ru': ['Пять пальцев', 'Пять блюд', 'Пять друзей', 'Пять часов'],
                'options_kz': ['Бес саусақ', 'Бес тағам', 'Бес дос', 'Бес сағат'],
                'correct_answer': 0,
                'explanation_en': 'Beshbarmak means "five fingers" as it was traditionally eaten with hands.',
                'explanation_ru': 'Бешбармак означает "пять пальцев", так как его традиционно ели руками.',
                'explanation_kz': 'Бесбармақ "бес саусақ" дегенді білдіреді, себебі оны дәстүрлі түрде қолмен жейді.',
                'order': 1
            },
            {
                'question_en': 'What is the main ingredient in Baursak?',
                'question_ru': 'Какой основной ингредиент в Баурсаке?',
                'question_kz': 'Бауырсақтың негізгі ингредиенті не?',
                'options_en': ['Dough', 'Meat', 'Rice', 'Potato'],
                'options_ru': ['Тесто', 'Мясо', 'Рис', 'Картофель'],
                'options_kz': ['Қамыр', 'Ет', 'Күріш', 'Картоп'],
                'correct_answer': 0,
                'explanation_en': 'Baursak is deep-fried dough, golden and puffy.',
                'explanation_ru': 'Баурсак - это обжаренное во фритюре тесто, золотистое и воздушное.',
                'explanation_kz': 'Бауырсақ - қуырылған қамыр, алтын түсті және үлпілдек.',
                'order': 2
            },
            {
                'question_en': 'What drink is traditionally served with Beshbarmak?',
                'question_ru': 'Какой напиток традиционно подается с Бешбармаком?',
                'question_kz': 'Бесбармақпен қандай сусын дәстүрлі түрде беріледі?',
                'options_en': ['Sorpa (broth)', 'Tea', 'Kumis', 'Water'],
                'options_ru': ['Сорпа (бульон)', 'Чай', 'Кумыс', 'Вода'],
                'options_kz': ['Сорпа', 'Шай', 'Қымыз', 'Су'],
                'correct_answer': 0,
                'explanation_en': 'Sorpa (meat broth) is served during and after Beshbarmak.',
                'explanation_ru': 'Сорпа (мясной бульон) подается во время и после Бешбармака.',
                'explanation_kz': 'Сорпа (ет сорпасы) Бесбармақ кезінде және кейін беріледі.',
                'order': 3
            },
            {
                'question_en': 'What is Kumis made from?',
                'question_ru': 'Из чего делается Кумыс?',
                'question_kz': 'Қымыз неден жасалады?',
                'options_en': ["Mare's milk", "Cow's milk", 'Goat milk', 'Camel milk'],
                'options_ru': ['Кобылье молоко', 'Коровье молоко', 'Козье молоко', 'Верблюжье молоко'],
                'options_kz': ['Бие сүті', 'Сиыр сүті', 'Ешкі сүті', 'Түйе сүті'],
                'correct_answer': 0,
                'explanation_en': "Kumis is a fermented dairy product made from mare's milk.",
                'explanation_ru': 'Кумыс - это ферментированный молочный продукт из кобыльего молока.',
                'explanation_kz': 'Қымыз - бие сүтінен жасалған ашытқан сүт өнімі.',
                'order': 4
            },
            {
                'question_en': 'What meat is most commonly used in Beshbarmak?',
                'question_ru': 'Какое мясо чаще всего используется в Бешбармаке?',
                'question_kz': 'Бесбармақта қандай ет жиі қолданылады?',
                'options_en': ['Horse and mutton', 'Chicken', 'Beef', 'Pork'],
                'options_ru': ['Конина и баранина', 'Курица', 'Говядина', 'Свинина'],
                'options_kz': ['Жылқы мен қой еті', 'Тауық', 'Сиыр еті', 'Шошқа еті'],
                'correct_answer': 0,
                'explanation_en': 'Traditional Beshbarmak uses horse meat and mutton.',
                'explanation_ru': 'В традиционном Бешбармаке используется конина и баранина.',
                'explanation_kz': 'Дәстүрлі Бесбармақта жылқы мен қой еті қолданылады.',
                'order': 5
            }
        ]

        for q_data in cuisine_questions:
            QuizQuestion.objects.get_or_create(
                quiz=quiz_cuisine,
                order=q_data['order'],
                defaults=q_data
            )

        # ===== КВИЗ 3: МУЗЫКА =====
        quiz_music = Quiz.objects.get_or_create(
            slug='kazakh-music-instruments',
            defaults={
                'category': categories['music'],
                'title_en': 'Kazakh Musical Instruments',
                'title_ru': 'Казахские музыкальные инструменты',
                'title_kz': 'Қазақ музыкалық аспаптары',
                'description_en': 'Discover traditional Kazakh instruments',
                'description_ru': 'Познакомьтесь с традиционными казахскими инструментами',
                'description_kz': 'Дәстүрлі қазақ аспаптарын танып білу',
                'difficulty': 'medium',
                'time_limit': 300,
                'order': 3
            }
        )[0]

        music_questions = [
            {
                'question_en': 'How many strings does a Dombra have?',
                'question_ru': 'Сколько струн у Домбры?',
                'question_kz': 'Домбырада қанша ішек бар?',
                'options_en': ['2', '3', '4', '6'],
                'options_ru': ['2', '3', '4', '6'],
                'options_kz': ['2', '3', '4', '6'],
                'correct_answer': 0,
                'explanation_en': 'Dombra is a two-stringed traditional Kazakh instrument.',
                'explanation_ru': 'Домбра - это двухструнный традиционный казахский инструмент.',
                'explanation_kz': 'Домбыра - екі ішекті дәстүрлі қазақ аспабы.',
                'order': 1
            },
            {
                'question_en': 'What is Kobyz made from?',
                'question_ru': 'Из чего сделан Кобыз?',
                'question_kz': 'Қобыз неден жасалған?',
                'options_en': ['Single piece of wood', 'Metal', 'Bamboo', 'Plastic'],
                'options_ru': ['Цельный кусок дерева', 'Металл', 'Бамбук', 'Пластик'],
                'options_kz': ['Бір ағаш бөлігі', 'Металл', 'Бамбук', 'Пластик'],
                'correct_answer': 0,
                'explanation_en': 'Kobyz is carved from a single piece of wood and has mystical significance.',
                'explanation_ru': 'Кобыз вырезается из цельного куска дерева и имеет мистическое значение.',
                'explanation_kz': 'Қобыз бір ағаш бөлігінен жасалады және мистикалық мәні бар.',
                'order': 2
            },
            {
                'question_en': 'What is Sybyzgy?',
                'question_ru': 'Что такое Сыбызгы?',
                'question_kz': 'Сыбызғы дегеніміз не?',
                'options_en': ['Traditional flute', 'Drum', 'String instrument', 'Bell'],
                'options_ru': ['Традиционная флейта', 'Барабан', 'Струнный инструмент', 'Колокольчик'],
                'options_kz': ['Дәстүрлі сыбызғы', 'Дауыл', 'Ішекті аспап', 'Қоңырау'],
                'correct_answer': 0,
                'explanation_en': 'Sybyzgy is a traditional Kazakh flute made from reed.',
                'explanation_ru': 'Сыбызгы - традиционная казахская флейта из тростника.',
                'explanation_kz': 'Сыбызғы - қамыстан жасалған дәстүрлі қазақ сыбызғысы.',
                'order': 3
            },
            {
                'question_en': 'Who traditionally played Kobyz?',
                'question_ru': 'Кто традиционно играл на Кобызе?',
                'question_kz': 'Қобызда дәстүрлі түрде кім ойнаған?',
                'options_en': ['Shamans and bards', 'Warriors', 'Children', 'Merchants'],
                'options_ru': ['Шаманы и баксы', 'Воины', 'Дети', 'Торговцы'],
                'options_kz': ['Бақсылар мен жыраулар', 'Жауынгерлер', 'Балалар', 'Саудагерлер'],
                'correct_answer': 0,
                'explanation_en': 'Kobyz was played by shamans and bards for spiritual ceremonies.',
                'explanation_ru': 'На Кобызе играли шаманы и баксы для духовных церемоний.',
                'explanation_kz': 'Қобызда бақсылар мен жыраулар рухани рәсімдерде ойнаған.',
                'order': 4
            },
            {
                'question_en': 'What is Aitys?',
                'question_ru': 'Что такое Айтыс?',
                'question_kz': 'Айтыс дегеніміз не?',
                'options_en': ['Poetry competition with Dombra', 'Dance', 'Food festival', 'Wrestling'],
                'options_ru': ['Поэтическое состязание с Домброй', 'Танец', 'Фестиваль еды', 'Борьба'],
                'options_kz': ['Домбырамен ақындар жарысы', 'Би', 'Тағам фестивалі', 'Күрес'],
                'correct_answer': 0,
                'explanation_en': 'Aitys is improvised poetry competition accompanied by Dombra.',
                'explanation_ru': 'Айтыс - импровизированное поэтическое состязание с Домброй.',
                'explanation_kz': 'Айтыс - Домбырамен сүйемелденген импровизациялық ақындар жарысы.',
                'order': 5
            }
        ]

        for q_data in music_questions:
            QuizQuestion.objects.get_or_create(
                quiz=quiz_music,
                order=q_data['order'],
                defaults=q_data
            )

        # ===== КВИЗ 4: ИСТОРИЯ (сложный) =====
        quiz_history = Quiz.objects.get_or_create(
            slug='kazakh-history-advanced',
            defaults={
                'category': categories['history'],
                'title_en': 'Kazakh History - Advanced',
                'title_ru': 'История Казахстана - Продвинутый',
                'title_kz': 'Қазақстан тарихы - Жоғары деңгей',
                'description_en': 'Deep dive into Kazakh history and culture',
                'description_ru': 'Глубокое погружение в историю и культуру Казахстана',
                'description_kz': 'Қазақстан тарихы мен мәдениетіне терең үңілу',
                'difficulty': 'hard',
                'time_limit': 420,
                'order': 4
            }
        )[0]

        history_questions = [
            {
                'question_en': 'When was Kazakhstan declared independent?',
                'question_ru': 'Когда Казахстан провозгласил независимость?',
                'question_kz': 'Қазақстан қашан тәуелсіздік алды?',
                'options_en': ['December 16, 1991', 'August 30, 1995', 'October 25, 1990', 'March 22, 1992'],
                'options_ru': ['16 декабря 1991', '30 августа 1995', '25 октября 1990', '22 марта 1992'],
                'options_kz': ['16 желтоқсан 1991', '30 тамыз 1995', '25 қазан 1990', '22 наурыз 1992'],
                'correct_answer': 0,
                'explanation_en': 'Kazakhstan declared independence on December 16, 1991.',
                'explanation_ru': 'Казахстан провозгласил независимость 16 декабря 1991 года.',
                'explanation_kz': 'Қазақстан 1991 жылдың 16 желтоқсанында тәуелсіздік алды.',
                'order': 1
            },
            {
                'question_en': 'What was the capital before Astana?',
                'question_ru': 'Какой город был столицей до Астаны?',
                'question_kz': 'Астанаға дейін қай қала астана болды?',
                'options_en': ['Almaty', 'Shymkent', 'Karaganda', 'Taraz'],
                'options_ru': ['Алматы', 'Шымкент', 'Караганда', 'Тараз'],
                'options_kz': ['Алматы', 'Шымкент', 'Қарағанды', 'Тараз'],
                'correct_answer': 0,
                'explanation_en': 'Almaty was the capital until 1997 when it moved to Astana.',
                'explanation_ru': 'Алматы была столицей до 1997 года, когда её перенесли в Астану.',
                'explanation_kz': 'Алматы 1997 жылға дейін астана болды, содан кейін Астанаға көшті.',
                'order': 2
            },
            {
                'question_en': 'What is the Silk Road?',
                'question_ru': 'Что такое Великий Шелковый путь?',
                'question_kz': 'Ұлы Жібек жолы дегеніміз не?',
                'options_en': ['Ancient trade route through Kazakhstan', 'River', 'Mountain range', 'Festival'],
                'options_ru': ['Древний торговый путь через Казахстан', 'Река', 'Горная цепь', 'Фестиваль'],
                'options_kz': ['Қазақстан арқылы өткен ежелгі сауда жолы', 'Өзен', 'Тау тізбегі', 'Фестиваль'],
                'correct_answer': 0,
                'explanation_en': 'The Silk Road was an ancient network of trade routes passing through Kazakhstan.',
                'explanation_ru': 'Великий Шелковый путь - древняя сеть торговых путей, проходящая через Казахстан.',
                'explanation_kz': 'Ұлы Жібек жолы - Қазақстан арқылы өткен ежелгі сауда жолдарының желісі.',
                'order': 3
            }
        ]

        for q_data in history_questions:
            QuizQuestion.objects.get_or_create(
                quiz=quiz_history,
                order=q_data['order'],
                defaults=q_data
            )

        # Статистика
        total_quizzes = Quiz.objects.count()
        total_questions = QuizQuestion.objects.count()

        self.stdout.write(self.style.SUCCESS(f'\n✅ Создано {total_quizzes} квизов с {total_questions} вопросами!'))
        self.stdout.write(self.style.SUCCESS('Запустите сервер и проверьте квизы'))

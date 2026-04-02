# backend/apps/forum/management/commands/seed_forum.py
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from apps.forum.models import ForumCategory, ForumTopic, ForumReply
from datetime import datetime, timedelta
import random

User = get_user_model()


class Command(BaseCommand):
    help = 'Заполняет форум тестовыми данными'

    def handle(self, *args, **kwargs):
        self.stdout.write('🔄 Заполняем форум...')

        # Get or create users
        try:
            admin = User.objects.get(email='admin@qazaqlyq.kz')
            user = User.objects.get(email='user@qazaqlyq.kz')
        except User.DoesNotExist:
            self.stdout.write(self.style.ERROR('Сначала выполните seed_db для создания пользователей'))
            return

        # Create Forum Categories
        categories_data = [
            {
                'name_en': 'General Discussion',
                'name_ru': 'Общие обсуждения',
                'name_kz': 'Жалпы талқылау',
                'description_en': 'Talk about anything related to Kazakh culture, traditions, and heritage',
                'description_ru': 'Обсуждайте всё, что связано с казахской культурой, традициями и наследием',
                'description_kz': 'Қазақ мәдениеті, дәстүрлері және мұрасына қатысты кез келген нәрсені талқылаңыз',
                'slug': 'general',
                'icon': '💬',
                'order': 1
            },
            {
                'name_en': 'Traditions & Customs',
                'name_ru': 'Традиции и обычаи',
                'name_kz': 'Дәстүрлер мен әдет-ғұрыптар',
                'description_en': 'Share and learn about traditional Kazakh customs and rituals',
                'description_ru': 'Делитесь и изучайте традиционные казахские обычаи и ритуалы',
                'description_kz': 'Дәстүрлі қазақ әдет-ғұрыптары мен рәсімдерімен бөлісіңіз және үйреніңіз',
                'slug': 'traditions',
                'icon': '🎭',
                'order': 2
            },
            {
                'name_en': 'Language Learning',
                'name_ru': 'Изучение языка',
                'name_kz': 'Тіл үйрену',
                'description_en': 'Practice Kazakh language, ask questions, and help others learn',
                'description_ru': 'Практикуйте казахский язык, задавайте вопросы и помогайте другим учиться',
                'description_kz': 'Қазақ тілін жаттықтырыңыз, сұрақтар қойыңыз және басқаларға үйренуге көмектесіңіз',
                'slug': 'language',
                'icon': '📚',
                'order': 3
            },
            {
                'name_en': 'Events & Meetups',
                'name_ru': 'События и встречи',
                'name_kz': 'Оқиғалар мен кездесулер',
                'description_en': 'Organize and find local cultural events and meetups',
                'description_ru': 'Организуйте и находите местные культурные события и встречи',
                'description_kz': 'Жергілікті мәдени оқиғалар мен кездесулерді ұйымдастырыңыз және табыңыз',
                'slug': 'events',
                'icon': '📅',
                'order': 4
            },
            {
                'name_en': 'Music & Dance',
                'name_ru': 'Музыка и танцы',
                'name_kz': 'Музыка және би',
                'description_en': 'Discuss traditional music, instruments, and dances',
                'description_ru': 'Обсуждайте традиционную музыку, инструменты и танцы',
                'description_kz': 'Дәстүрлі музыка, аспаптар және билер туралы талқылаңыз',
                'slug': 'music',
                'icon': '🎵',
                'order': 5
            },
            {
                'name_en': 'Cuisine',
                'name_ru': 'Кухня',
                'name_kz': 'Асхана',
                'description_en': 'Share recipes and cooking tips for traditional Kazakh dishes',
                'description_ru': 'Делитесь рецептами и советами по приготовлению традиционных казахских блюд',
                'description_kz': 'Дәстүрлі қазақ тағамдарын дайындау рецепттері мен кеңестерімен бөлісіңіз',
                'slug': 'cuisine',
                'icon': '🍖',
                'order': 6
            }
        ]

        categories = {}
        for cat_data in categories_data:
            cat, created = ForumCategory.objects.get_or_create(
                slug=cat_data['slug'],
                defaults=cat_data
            )
            categories[cat_data['slug']] = cat
            if created:
                self.stdout.write(f'  ✓ Created category: {cat.name_en}')

        # Create Topics
        topics_data = [
            {
                'category': categories['general'],
                'author': user,
                'title': 'Welcome to Qazaqlyq Community!',
                'content': '''Hello everyone! I'm excited to join this community and learn more about Kazakh culture. 

Looking forward to connecting with all of you and sharing experiences!''',
                'is_pinned': True,
                'views_count': 523
            },
            {
                'category': categories['traditions'],
                'author': user,
                'title': 'Nauryz Celebration - Share Your Family Traditions',
                'content': '''Nauryz is coming soon! I'd love to hear about your family's special traditions during this holiday.

In our family, we always prepare Nauryz kozhe with 7 ingredients. What about you?''',
                'views_count': 234
            },
            {
                'category': categories['language'],
                'author': admin,
                'title': 'Daily Kazakh Word Challenge - Week 1',
                'content': '''Let's learn together! Each day I'll post a new Kazakh word with examples.

Today's word: "Сәлем" (Salem) - Hello/Greetings
Example: "Сәлем, қалың қалай?" - Hello, how are you?''',
                'views_count': 445
            },
            {
                'category': categories['events'],
                'author': user,
                'title': 'Almaty Traditional Music Festival - Who\'s Going?',
                                                                          'content': '''There's a traditional music festival happening in Almaty next month. 

Anyone planning to attend? Maybe we could meet up!''',
        'views_count': 167
        },
        {
            'category': categories['music'],
            'author': admin,
            'title': 'Learning to Play Dombra - Tips for Beginners',
            'content': '''I recently started learning dombra and wanted to share some tips for other beginners:

1. Start with simple melodies
2. Practice finger positioning daily
3. Watch traditional performers for inspiration

What helped you when you started?''',
            'views_count': 312
        },
        {
            'category': categories['cuisine'],
            'author': user,
            'title': 'Authentic Beshbarmak Recipe - My Grandmother\'s Secret',
                                                                           'content': '''My grandmother taught me her special beshbarmak recipe. The key is in the broth preparation!

Would anyone be interested in a detailed recipe with photos?''',
            'views_count': 678
        },
        {
            'category': categories['traditions'],
            'author': admin,
            'title': 'Betashar Ceremony - Modern Adaptations',
            'content': '''How has the Betashar ceremony evolved in your experience? 

I've noticed some families incorporating modern elements while keeping the traditional core.''',
            'views_count': 289
        },
        {
            'category': categories['language'],
            'author': user,
            'title': 'Kazakh Tongue Twisters - Practice Your Pronunciation',
            'content': '''Let's have some fun with pronunciation! Share your favorite Kazakh tongue twisters.

Here's mine: "Қара қасқа қақпақты қақ-қақ қақты"''',
            'views_count': 156
        }
        ]

        topics = []
        for topic_data in topics_data:
            topic, created = ForumTopic.objects.get_or_create(
                title=topic_data['title'],
                defaults={
                    'category': topic_data['category'],
                    'author': topic_data['author'],
                    'content': topic_data['content'],
                    'is_pinned': topic_data.get('is_pinned', False),
                    'views_count': topic_data['views_count']
                }
            )
            topics.append(topic)
            if created:
                self.stdout.write(f'  ✓ Created topic: {topic.title}')

        # Create Replies
        replies_data = [
            {
                'topic': topics[0],
                'author': admin,
                'content': 'Welcome! So glad to have you here. Feel free to ask any questions!'
            },
            {
                'topic': topics[0],
                'author': user,
                'content': 'Thank you! This community looks amazing already.'
            },
            {
                'topic': topics[1],
                'author': admin,
                'content': '''Great topic! In our family, we always invite neighbors to share Nauryz kozhe.

It's a beautiful tradition of community and sharing.'''
            },
            {
                'topic': topics[1],
                'author': user,
                'content': 'We do the same! It\'s wonderful how food brings people together.'
            },
            {
                'topic': topics[2],
                'author': user,
                'content': 'This is so helpful! I\'ve been trying to learn Kazakh for months.'
        },
        {
        'topic': topics[3],
        'author': admin,
        'content': 'I\'m planning to go! Would love to meet up with fellow community members.'
        },
        {
        'topic': topics[4],
        'author': user,
        'content': 'Finger positioning was definitely my biggest challenge at first!'
        },
        {
            'topic': topics[5],
            'author': admin,
            'content': 'Yes please! I\'d love to see the recipe with photos.'
        },
        {
        'topic': topics[5],
        'author': user,
        'content': 'Same here! Grandmother\'s recipes are always the best.'
        },
        {
            'topic': topics[6],
            'author': user,
            'content': '''Interesting observation! I think it's good to adapt while respecting the core values.'''
        },
        ]

        for reply_data in replies_data:
            ForumReply.objects.get_or_create(
                topic=reply_data['topic'],
                author=reply_data['author'],
                content=reply_data['content']
            )

        self.stdout.write(self.style.SUCCESS('\n✅ Форум успешно заполнен!'))
        self.stdout.write(f'  • Категорий: {ForumCategory.objects.count()}')
        self.stdout.write(f'  • Тем: {ForumTopic.objects.count()}')
        self.stdout.write(f'  • Ответов: {ForumReply.objects.count()}')

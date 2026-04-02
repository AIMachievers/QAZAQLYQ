from django.conf import settings
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from groq import Groq

# Инициализация клиента Groq через ключ из settings
client = Groq(api_key=settings.GROQ_API_KEY)

SYSTEM_PROMPTS = {
    'en': "You are a helpful AI assistant specializing in Kazakh culture, traditions, and heritage.",
    'ru': "Вы - полезный AI помощник, специализирующийся на казахской культуре, традициях и наследии.",
    'kz': "Сіз қазақ мәдениеті, дәстүрлері және мұрасы бойынша маманданған пайдалы AI көмекшісіз."
}

FALLBACK_RESPONSES = {
    'en': "I'd be happy to help you learn about Kazakh culture! Ask me anything.",
    'ru': "Я помогу вам узнать о казахской культуре! Спросите меня о чем угодно.",
    'kz': "Мен сізге қазақ мәдениеті туралы білуге көмектесемін! Сіз не білгіңіз келеді?"
}

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def groq_chat(request):
    messages = request.data.get('messages', [])
    language = request.data.get('language', 'en')

    if not messages:
        return Response({'error': 'No messages provided', 'status': 'error'}, status=400)

    system_prompt = SYSTEM_PROMPTS.get(language, SYSTEM_PROMPTS['en'])
    api_messages = [{"role": "system", "content": system_prompt}]

    for msg in messages:
        api_messages.append({
            "role": msg.get("role", "user"),
            "content": msg.get("content", "")
        })

    try:
        chat_completion = client.chat.completions.create(
            messages=api_messages,
            model="llama-3.3-70b-versatile"
        )
        assistant_message = chat_completion.choices[0].message.content

        return Response({
            'message': assistant_message,
            'status': 'success'
        })

    except Exception as e:
        return Response({
            'message': FALLBACK_RESPONSES.get(language, FALLBACK_RESPONSES['en']),
            'error': str(e),
            'status': 'error'
        }, status=500)

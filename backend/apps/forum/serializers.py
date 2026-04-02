# backend/apps/forum/serializers.py
from rest_framework import serializers
from .models import ForumCategory, ForumTopic, ForumReply
from apps.users.serializers import UserSerializer


class ForumCategorySerializer(serializers.ModelSerializer):
    topics_count = serializers.SerializerMethodField()
    last_topic = serializers.SerializerMethodField()

    class Meta:
        model = ForumCategory
        fields = '__all__'

    def get_topics_count(self, obj):
        return obj.topics.count()

    def get_last_topic(self, obj):
        last = obj.topics.order_by('-created_at').first()
        if last:
            return {
                'id': last.id,
                'title': last.title,
                'author': last.author.username,
                'created_at': last.created_at
            }
        return None


class ForumReplySerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)

    class Meta:
        model = ForumReply
        fields = '__all__'
        read_only_fields = ['author', 'created_at', 'updated_at']


class ForumTopicSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)
    category = ForumCategorySerializer(read_only=True)
    category_id = serializers.IntegerField(write_only=True)
    replies_count = serializers.ReadOnlyField()
    last_reply = serializers.SerializerMethodField()

    class Meta:
        model = ForumTopic
        fields = '__all__'
        read_only_fields = ['author', 'views_count', 'created_at', 'updated_at']

    def get_last_reply(self, obj):
        last = obj.last_reply
        if last:
            return {
                'id': last.id,
                'author': last.author.username,
                'created_at': last.created_at
            }
        return None


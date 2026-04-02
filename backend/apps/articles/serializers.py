from rest_framework import serializers
from .models import Article
from apps.users.serializers import UserSerializer
from apps.traditions.serializers import CategorySerializer


class ArticleSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    category_id = serializers.IntegerField(write_only=True, required=False)
    likes_count = serializers.SerializerMethodField()
    comments_count = serializers.SerializerMethodField()

    class Meta:
        model = Article
        fields = '__all__'
        read_only_fields = ['author', 'status', 'reviewed_by', 'reviewed_at', 'views_count']

    def get_likes_count(self, obj):
        from apps.social.models import Like
        from django.contrib.contenttypes.models import ContentType
        ct = ContentType.objects.get_for_model(Article)
        return Like.objects.filter(content_type=ct, object_id=obj.id).count()

    def get_comments_count(self, obj):
        from apps.social.models import Comment
        from django.contrib.contenttypes.models import ContentType
        ct = ContentType.objects.get_for_model(Article)
        return Comment.objects.filter(content_type=ct, object_id=obj.id).count()


from rest_framework import serializers
from .models import Category, Tradition


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name_en', 'name_ru', 'name_kz', 'slug', 'icon']


class TraditionSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    likes_count = serializers.SerializerMethodField()
    comments_count = serializers.SerializerMethodField()
    is_liked = serializers.SerializerMethodField()
    is_bookmarked = serializers.SerializerMethodField()

    class Meta:
        model = Tradition
        fields = '__all__'

    def get_likes_count(self, obj):
        try:
            from apps.social.models import Like
            from django.contrib.contenttypes.models import ContentType
            ct = ContentType.objects.get_for_model(Tradition)
            return Like.objects.filter(content_type=ct, object_id=obj.id).count()
        except:
            return 0

    def get_comments_count(self, obj):
        try:
            from apps.social.models import Comment
            from django.contrib.contenttypes.models import ContentType
            ct = ContentType.objects.get_for_model(Tradition)
            return Comment.objects.filter(content_type=ct, object_id=obj.id).count()
        except:
            return 0

    def get_is_liked(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            try:
                from apps.social.models import Like
                from django.contrib.contenttypes.models import ContentType
                ct = ContentType.objects.get_for_model(Tradition)
                return Like.objects.filter(user=request.user, content_type=ct, object_id=obj.id).exists()
            except:
                return False
        return False

    def get_is_bookmarked(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            try:
                from apps.social.models import Bookmark
                from django.contrib.contenttypes.models import ContentType
                ct = ContentType.objects.get_for_model(Tradition)
                return Bookmark.objects.filter(user=request.user, content_type=ct, object_id=obj.id).exists()
            except:
                return False
        return False
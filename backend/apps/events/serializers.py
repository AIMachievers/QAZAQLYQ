from rest_framework import serializers
from .models import Event
from apps.users.serializers import UserSerializer


class EventSerializer(serializers.ModelSerializer):
    created_by = UserSerializer(read_only=True)
    attendees_count = serializers.ReadOnlyField()
    is_full = serializers.ReadOnlyField()
    is_registered = serializers.SerializerMethodField()

    class Meta:
        model = Event
        fields = '__all__'

    def get_is_registered(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return obj.registered_users.filter(id=request.user.id).exists()
        return False


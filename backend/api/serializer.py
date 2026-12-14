from rest_framework import serializers
from .models import Skill, Project
from .models import ContactMessage


class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = '__all__'

class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = '__all__'

class ContactMessageSerializer(serializers.ModelSerializer):
    message = serializers.CharField(max_length=4000)
    class Meta:
        model = ContactMessage
        fields = ('name', 'email', 'message')
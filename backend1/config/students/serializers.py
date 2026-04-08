from rest_framework import serializers
from .models import Student

class StudentSerializer(serializers.ModelSerializer):
    total = serializers.SerializerMethodField()
    grade = serializers.SerializerMethodField()

    class Meta:
        model = Student
        fields = '__all__'

    def get_total(self, obj):
        return obj.total()

    def get_grade(self, obj):
        return obj.grade()
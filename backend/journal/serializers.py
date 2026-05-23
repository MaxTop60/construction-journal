from rest_framework import serializers
from .models import WorkRecord, WorkType

class WorkTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = WorkType
        fields = '__all__'

class WorkRecordSerializer(serializers.ModelSerializer):
    work_type_name = serializers.ReadOnlyField(source='work_type.name')
    work_type_unit = serializers.ReadOnlyField(source='work_type.unit')
    
    class Meta:
        model = WorkRecord
        fields = ['id', 'date', 'work_type', 'work_type_name', 
                 'work_type_unit', 'quantity', 'executor_name']
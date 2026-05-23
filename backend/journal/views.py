from rest_framework import viewsets
from .models import WorkRecord, WorkType
from .serializers import WorkRecordSerializer, WorkTypeSerializer

class WorkRecordViewSet(viewsets.ModelViewSet):
    queryset = WorkRecord.objects.all().order_by('-date')
    serializer_class = WorkRecordSerializer

class WorkTypeViewSet(viewsets.ModelViewSet):
    queryset = WorkType.objects.all()
    serializer_class = WorkTypeSerializer
from django.contrib import admin
from .models import WorkType, WorkRecord

@admin.register(WorkType)
class WorkTypeAdmin(admin.ModelAdmin):
    list_display = ['name', 'unit']

@admin.register(WorkRecord)
class WorkRecordAdmin(admin.ModelAdmin):
    list_display = ['date', 'work_type', 'quantity', 'executor_name']
    list_filter = ['date', 'work_type']
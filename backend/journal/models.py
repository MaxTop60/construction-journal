from django.db import models

class WorkType(models.Model):
    name = models.CharField(max_length=200)
    unit = models.CharField(max_length=20, default='м³')
    
    def __str__(self):
        return f"{self.name} ({self.unit})"

class WorkRecord(models.Model):
    date = models.DateField()
    work_type = models.ForeignKey(WorkType, on_delete=models.PROTECT)
    quantity = models.DecimalField(max_digits=10, decimal_places=2)
    executor_name = models.CharField(max_length=200)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.date} - {self.work_type.name}"
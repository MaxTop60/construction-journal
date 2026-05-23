from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from journal.views import WorkRecordViewSet, WorkTypeViewSet

router = DefaultRouter()
router.register(r'records', WorkRecordViewSet)
router.register(r'work-types', WorkTypeViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]
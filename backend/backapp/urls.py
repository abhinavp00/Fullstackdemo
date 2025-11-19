from django.urls import path,include
from rest_framework.routers import DefaultRouter
from .views import PaitentViewSet

router = DefaultRouter()
router.register(r'paitent',PaitentViewSet)

urlpatterns = [
    path("",include(router.urls))
]

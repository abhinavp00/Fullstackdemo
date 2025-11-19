from django.shortcuts import render
from rest_framework import viewsets
from .models import Paitent
from .serializers import PaitentSerializers

class PaitentViewSet(viewsets.ModelViewSet):
    queryset = Paitent.objects.all()
    serializer_class =PaitentSerializers


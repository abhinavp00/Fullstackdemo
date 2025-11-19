from rest_framework import serializers
from .models import Paitent

class PaitentSerializers(serializers.ModelSerializer):
    class Meta:
        model= Paitent
        fields='__all__'
        

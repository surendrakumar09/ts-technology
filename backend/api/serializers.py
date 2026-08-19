from rest_framework import serializers
from .models import Inquiry, Placement, AnnouncementTicker

class InquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Inquiry
        fields = '__all__'

class PlacementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Placement
        fields = '__all__'

class AnnouncementTickerSerializer(serializers.ModelSerializer):
    class Meta:
        model = AnnouncementTicker
        fields = '__all__'

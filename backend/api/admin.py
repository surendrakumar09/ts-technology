from django.contrib import admin
from .models import Inquiry, Placement, AnnouncementTicker

@admin.register(Inquiry)
class InquiryAdmin(admin.ModelAdmin):
    list_display = ('lead_id', 'name', 'phone', 'email', 'course', 'status', 'created_at')
    list_filter = ('status', 'course', 'inquiry_type', 'created_at')
    search_fields = ('lead_id', 'name', 'phone', 'email', 'course', 'notes')
    list_editable = ('status',)
    date_hierarchy = 'created_at'

@admin.register(Placement)
class PlacementAdmin(admin.ModelAdmin):
    list_display = ('name', 'company', 'role', 'package_lpa', 'batch', 'created_at')
    list_filter = ('company', 'batch', 'created_at')
    search_fields = ('name', 'company', 'role')

@admin.register(AnnouncementTicker)
class AnnouncementTickerAdmin(admin.ModelAdmin):
    list_display = ('text', 'is_active', 'updated_at')
    list_editable = ('is_active',)

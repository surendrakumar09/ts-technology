from django.urls import path
from . import views

urlpatterns = [
    path('inquiries/create/', views.inquiry_create, name='inquiry-create'),
    path('inquiries/', views.inquiry_list, name='inquiry-list'),
    path('inquiries/<str:pk>/', views.inquiry_detail, name='inquiry-detail'),
    path('placements/', views.placement_list_create, name='placement-list-create'),
    path('placements/<int:pk>/', views.placement_detail, name='placement-detail'),
    path('ticker/', views.ticker_detail_update, name='ticker-detail-update'),
]

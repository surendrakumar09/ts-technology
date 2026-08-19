import random
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from .models import Inquiry, Placement, AnnouncementTicker
from .serializers import InquirySerializer, PlacementSerializer, AnnouncementTickerSerializer

@api_view(['POST'])
@permission_classes([AllowAny])
def inquiry_create(request):
    data = request.data.copy()
    if not data.get('lead_id'):
        data['lead_id'] = f"LEAD-{random.randint(1000, 9999)}"
    
    serializer = InquirySerializer(data=data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([AllowAny])
def inquiry_list(request):
    inquiries = Inquiry.objects.all()
    
    status_filter = request.GET.get('status', 'all')
    course_filter = request.GET.get('course', 'all')
    search_query = request.GET.get('search', '').strip().lower()

    if status_filter != 'all':
        inquiries = inquiries.filter(status=status_filter)
    
    if course_filter != 'all':
        inquiries = inquiries.filter(course__icontains=course_filter)
        
    if search_query:
        inquiries = inquiries.filter(
            name__icontains=search_query
        ) | inquiries.filter(
            phone__icontains=search_query
        ) | inquiries.filter(
            email__icontains=search_query
        ) | inquiries.filter(
            course__icontains=search_query
        ) | inquiries.filter(
            lead_id__icontains=search_query
        )

    serializer = InquirySerializer(inquiries, many=True)
    return Response(serializer.data)


@api_view(['GET', 'PATCH', 'DELETE'])
@permission_classes([AllowAny])
def inquiry_detail(request, pk):
    try:
        inquiry = Inquiry.objects.get(pk=pk)
    except Inquiry.DoesNotExist:
        try:
            inquiry = Inquiry.objects.get(lead_id=pk)
        except Inquiry.DoesNotExist:
            return Response({'error': 'Lead not found'}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        serializer = InquirySerializer(inquiry)
        return Response(serializer.data)

    elif request.method == 'PATCH':
        serializer = InquirySerializer(inquiry, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        inquiry.delete()
        return Response({'message': 'Lead deleted successfully'}, status=status.HTTP_204_NO_CONTENT)


@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def placement_list_create(request):
    if request.method == 'GET':
        placements = Placement.objects.all()
        serializer = PlacementSerializer(placements, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = PlacementSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
@permission_classes([AllowAny])
def placement_detail(request, pk):
    try:
        placement = Placement.objects.get(pk=pk)
    except Placement.DoesNotExist:
        return Response({'error': 'Placement record not found'}, status=status.HTTP_404_NOT_FOUND)

    placement.delete()
    return Response({'message': 'Placement record deleted'}, status=status.HTTP_204_NO_CONTENT)


@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def ticker_detail_update(request):
    ticker = AnnouncementTicker.objects.filter(is_active=True).first()
    
    if request.method == 'GET':
        if not ticker:
            default_text = '🚀 New Batches Starting This Week at Ramnagar, Ananthapur! Python Full Stack | Java | Software Testing | Data Science. Call +91 80080 66034 to Book Your Seat.'
            return Response({'text': default_text})
        return Response({'text': ticker.text})

    elif request.method == 'POST':
        text = request.data.get('text', '').strip()
        if not text:
            return Response({'error': 'Text cannot be empty'}, status=status.HTTP_400_BAD_REQUEST)
        
        if ticker:
            ticker.text = text
            ticker.save()
        else:
            ticker = AnnouncementTicker.objects.create(text=text, is_active=True)
            
        return Response({'text': ticker.text, 'message': 'Ticker updated successfully'})

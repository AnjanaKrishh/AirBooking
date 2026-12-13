from django.shortcuts import render
from rest_framework.permissions import IsAdminUser
from rest_framework import generics
# Create your views here.
from .models import Flight
from .serializers import FlightSerializer
from rest_framework.views import APIView
from rest_framework.response import Response

class FlightListView(generics.ListAPIView):
    queryset = Flight.objects.all()
    serializer_class = FlightSerializer
class FlightDetailView(generics.RetrieveAPIView):
    queryset = Flight.objects.all()
    serializer_class = FlightSerializer
    
class FlightSearchView(generics.ListAPIView):
    serializer_class = FlightSerializer

    def get_queryset(self):
        queryset = Flight.objects.filter(status='Scheduled')

        departure = self.request.query_params.get('departure')
        arrival = self.request.query_params.get('arrival')
        date = self.request.query_params.get('date')
        seats = self.request.query_params.get('seats')

        if seats:
            queryset = queryset.filter(available_seats__gte=seats)

        if departure:
            queryset = queryset.filter(departure_airport__icontains=departure)

        if arrival:
            queryset = queryset.filter(arrival_airport__icontains=arrival)

        if date:
            queryset = queryset.filter(departure_time__date=date)

        return queryset
class AdminFlightListView(generics.ListAPIView):
    queryset = Flight.objects.all()
    serializer_class = FlightSerializer
    permission_classes = [IsAdminUser]
class UpdateFlightStatusView(APIView):
    permission_classes = [IsAdminUser]

    def put(self, request, pk):
        try:
            flight = Flight.objects.get(id=pk)
        except Flight.DoesNotExist:
            return Response(
                {"error": "Flight not found"},
                status=404
            )

        new_status = request.data.get('status')

        valid_statuses = ['Scheduled', 'Delayed', 'Cancelled', 'Completed']

        if new_status not in valid_statuses:
            return Response(
                {"error": "Invalid flight status"},
                status=400
            )

        flight.status = new_status
        flight.save()

        return Response({
            "message": "Flight status updated successfully",
            "flight_number": flight.flight_number,
            "status": flight.status
        })
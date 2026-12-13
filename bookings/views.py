from django.shortcuts import render
from rest_framework.response import Response
from rest_framework import status
from rest_framework.views import APIView

# Create your views here.
from django.db import transaction
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import ValidationError
from flights.models import Flight
from .models import Booking
from .serializers import BookingSerializer


class BookingCreateView(generics.CreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def perform_create(self, serializer):
        flight = serializer.validated_data['flight']
        seats = serializer.validated_data['seats_booked']

        flight = Flight.objects.select_for_update().get(id=flight.id)

        if flight.status != 'Scheduled':
            raise ValidationError("This flight is not available for booking.")

        if seats <= 0:
            raise ValidationError("Please book at least one seat.")

        if seats > flight.available_seats:
            raise ValidationError("Not enough seats available.")

        total_price = flight.price * seats

        flight.available_seats -= seats
        flight.save()

        serializer.save(
            user=self.request.user,
            total_price=total_price
        )
class MyBookingsView(generics.ListAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user)
class BookingDetailView(generics.RetrieveAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user)
class BookingCancelView(APIView):
    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request, pk):
        try:
            booking = Booking.objects.select_for_update().get(
                id=pk,
                user=request.user
            )
        except Booking.DoesNotExist:
            return Response(
                {"error": "Booking not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        if booking.booking_status == 'Cancelled':
            return Response(
                {"error": "Booking is already cancelled"},
                status=status.HTTP_400_BAD_REQUEST
            )

        flight = Flight.objects.select_for_update().get(
            id=booking.flight.id
        )

        flight.available_seats += booking.seats_booked
        flight.save()

        booking.booking_status = 'Cancelled'
        booking.save()

        return Response({
            "message": "Booking cancelled successfully",
            "booking_id": booking.id
        })
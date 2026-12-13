
from rest_framework import serializers
from .models import Booking
from flights.models import Flight


class FlightBookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Flight
        fields = [
            'airline_name',
            'flight_number',
            'departure_airport',
            'arrival_airport',
            'departure_time',
            'arrival_time',
            'price'
        ]


class BookingSerializer(serializers.ModelSerializer):
    flight_details = FlightBookingSerializer(source='flight', read_only=True)

    class Meta:
        model = Booking
        fields = '__all__'
        read_only_fields = (
            'user',
            'total_price',
            'booking_status',
            'booking_date'
        )

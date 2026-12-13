from django.contrib import admin

# Register your models here.
from .models import Flight


@admin.register(Flight)
class FlightAdmin(admin.ModelAdmin):
    list_display = (
        'flight_number',
        'airline_name',
        'departure_airport',
        'arrival_airport',
        'departure_time',
        'price',
        'status'
    )

    list_filter = ('status', 'airline_name')

    search_fields = (
        'flight_number',
        'airline_name',
        'departure_airport',
        'arrival_airport'
    )

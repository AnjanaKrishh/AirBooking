
from django.db import models


class Flight(models.Model):

    STATUS_CHOICES = (
        ('Scheduled', 'Scheduled'),
        ('Delayed', 'Delayed'),
        ('Cancelled', 'Cancelled'),
        ('Completed', 'Completed'),
    )

    airline_name = models.CharField(max_length=100)
    flight_number = models.CharField(max_length=20, unique=True)

    departure_airport = models.CharField(max_length=100)
    arrival_airport = models.CharField(max_length=100)

    departure_time = models.DateTimeField()
    arrival_time = models.DateTimeField()

    total_seats = models.PositiveIntegerField()
    available_seats = models.PositiveIntegerField()

    price = models.DecimalField(max_digits=10, decimal_places=2)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='Scheduled'
    )

    def __str__(self):
        return self.flight_number

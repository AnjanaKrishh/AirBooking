from django.urls import path
from .views import (
    BookingCreateView,
    MyBookingsView,
    BookingDetailView,
    BookingCancelView
)

urlpatterns = [
    path('', BookingCreateView.as_view(), name='booking-create'),
    path('my-trips/', MyBookingsView.as_view(), name='my-trips'),
    path('<int:pk>/cancel/', BookingCancelView.as_view(), name='booking-cancel'),
    path('<int:pk>/', BookingDetailView.as_view(), name='booking-detail'),
]
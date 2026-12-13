from django.urls import path
from .views import (
    FlightListView,
    FlightDetailView,
    FlightSearchView,
    AdminFlightListView,
    UpdateFlightStatusView
)

urlpatterns = [
    path('', FlightListView.as_view(), name='flight-list'),
    path('search/', FlightSearchView.as_view(), name='flight-search'),
    path('admin/', AdminFlightListView.as_view(), name='admin-flight-list'),
    path('admin/<int:pk>/status/', UpdateFlightStatusView.as_view(), name='update-flight-status'),
    path('<int:pk>/', FlightDetailView.as_view(), name='flight-detail'),
]

from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    RegisterView,
    ProfileView,
    PendingUsersView,
    ApproveUserView,
    RejectUserView,
    CustomLoginView
)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', CustomLoginView.as_view(), name='login'),
    path('profile/', ProfileView.as_view(), name='profile'),

    path('admin/users/pending/', PendingUsersView.as_view(), name='pending-users'),
    path('admin/users/<int:id>/approve/', ApproveUserView.as_view(), name='approve-user'),
    path('admin/users/<int:id>/reject/', RejectUserView.as_view(), name='reject-user'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token-refresh'),
]

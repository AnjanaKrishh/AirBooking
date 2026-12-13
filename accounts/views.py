from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated,IsAdminUser
from .models import User
from .serializers import RegisterSerializer, AdminUserSerializer
from rest_framework_simplejwt.views import TokenObtainPairView

# User Registration
class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer


# User Profile
class ProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user

        data = {
            "username": user.username,
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name
        }

        return Response(data)

class PendingUsersView(generics.ListAPIView):
    serializer_class = AdminUserSerializer

    def get_queryset(self):
        return User.objects.filter(approval_status='Pending')

class ApproveUserView(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request, id):
        try:
            user = User.objects.get(id=id)
        except User.DoesNotExist:
            return Response(
                {"error": "User not found"},
                status=404
            )

        user.approval_status = 'Approved'
        user.save()

        return Response({
            "message": "User approved successfully"
        })

class RejectUserView(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request, id):
        try:
            user = User.objects.get(id=id)
        except User.DoesNotExist:
            return Response(
                {"error": "User not found"},
                status=404
            )

        user.approval_status = 'Rejected'
        user.save()

        return Response({
            "message": "User rejected successfully"
        })
        

class CustomLoginView(TokenObtainPairView):

    def post(self, request, *args, **kwargs):
        username = request.data.get('username')

        try:
            user = User.objects.get(username=username)
            print("Username:", user.username)
            print("Approval Status:", user.approval_status)
        except User.DoesNotExist:
            return Response(
                {"error": "Invalid username or password"},
                status=401
            )

        if user.approval_status == 'Pending':
            return Response(
                {"error": "Your account is waiting for admin approval"},
                status=403
            )

        if user.approval_status == 'Rejected':
            return Response(
                {"error": "Your account has been rejected"},
                status=403
            )

        return super().post(request, *args, **kwargs)


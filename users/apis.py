from rest_framework import serializers
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView


class UserMeApi(APIView):
    """Owned domain endpoint for the current user's profile.

    allauth headless (`/_allauth/browser/v1/auth/session`) is the source of truth
    for auth *state*; this endpoint returns the richer domain profile for the
    authenticated session.
    """

    permission_classes = [IsAuthenticated]

    class OutputSerializer(serializers.Serializer):
        id = serializers.IntegerField()
        email = serializers.EmailField()
        is_active = serializers.BooleanField()
        is_staff = serializers.BooleanField()

    def get(self, request):
        data = self.OutputSerializer(request.user).data
        return Response(data)

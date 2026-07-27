from django.utils.decorators import method_decorator
from django.views.decorators.csrf import ensure_csrf_cookie

from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView


class CsrfCookieApi(APIView):
    """
    Seed the ``csrftoken`` cookie.

    allauth headless (browser client) relies on Django's session + CSRF, but
    Django does not set the CSRF cookie on an arbitrary GET. The SPA calls this
    once on bootstrap (``ensureCsrf``) so subsequent unsafe requests can send the
    ``X-CSRFToken`` header. Login/logout/me are now handled by allauth headless.
    """

    permission_classes = [AllowAny]

    @method_decorator(ensure_csrf_cookie)
    def get(self, request):
        return Response({"details": "CSRF cookie set"})

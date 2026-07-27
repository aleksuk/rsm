from django.urls import path

from authentication.apis import CsrfCookieApi

urlpatterns = [
    path("csrf/", CsrfCookieApi.as_view(), name="csrf"),
]

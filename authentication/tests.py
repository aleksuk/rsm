import pytest
from allauth.account.models import EmailAddress

from django.urls import reverse

from users.factories import UserFactory

LOGIN_URL = "/_allauth/browser/v1/auth/login"
SIGNUP_URL = "/_allauth/browser/v1/auth/signup"
SESSION_URL = "/_allauth/browser/v1/auth/session"


@pytest.fixture
def user(db):
    user = UserFactory(email="member@example.com", password="password123")
    # allauth authenticates by email against EmailAddress rows.
    EmailAddress.objects.create(
        user=user, email=user.email, primary=True, verified=True
    )
    return user


class TestCsrfEndpoint:
    @pytest.mark.django_db
    def test_csrf_endpoint_sets_cookie(self, client):
        response = client.get(reverse("csrf"))
        assert response.status_code == 200
        assert "csrftoken" in response.cookies


class TestHeadlessSession:
    @pytest.mark.django_db
    def test_session_requires_authentication(self, client):
        response = client.get(SESSION_URL)
        assert response.status_code == 401

    def test_login_then_session_then_logout(self, client, user):
        login = client.post(
            LOGIN_URL,
            data={"email": user.email, "password": "password123"},
            content_type="application/json",
        )
        assert login.status_code == 200
        assert login.json()["meta"]["is_authenticated"] is True

        session = client.get(SESSION_URL)
        assert session.status_code == 200
        assert session.json()["meta"]["is_authenticated"] is True

        logout = client.delete(SESSION_URL)
        # allauth reports the now-unauthenticated state with 401 on logout.
        assert logout.status_code == 401
        assert logout.json()["meta"]["is_authenticated"] is False

    def test_login_with_wrong_password_fails(self, client, user):
        response = client.post(
            LOGIN_URL,
            data={"email": user.email, "password": "wrong-password"},
            content_type="application/json",
        )
        assert response.status_code == 400


class TestAllauthErrorNormalization:
    """allauth headless errors are rewritten into the app's standard shape by
    common.allauth_error_middleware (see common/custom_exception_handler.py)."""

    def test_login_error_is_normalized(self, client, user):
        response = client.post(
            LOGIN_URL,
            data={"email": user.email, "password": "wrong-password"},
            content_type="application/json",
        )
        assert response.status_code == 400
        body = response.json()
        # Standard shape: {status, code, message, extra:{fields}} — no `errors`.
        assert set(body) == {"status", "code", "message", "extra"}
        assert body["status"] == 400
        # allauth attaches the credential mismatch to `param: "password"`, so it
        # is keyed under that field (and shown inline on the password input).
        password_errors = body["extra"]["fields"]["password"]
        assert password_errors[0]["code"] == "email_password_mismatch"

    @pytest.mark.django_db
    def test_field_error_is_keyed_by_field(self, client):
        response = client.post(
            SIGNUP_URL,
            data={"email": "not-an-email", "password": "short"},
            content_type="application/json",
        )
        assert response.status_code == 400
        body = response.json()
        assert set(body) == {"status", "code", "message", "extra"}
        fields = body["extra"]["fields"]
        # Field-level errors are keyed by the offending field name.
        assert "email" in fields
        assert fields["email"][0]["message"]

    @pytest.mark.django_db
    def test_meta_only_response_is_left_untouched(self, client):
        # An unauthenticated session is a 401 with a `meta` object and no
        # `errors` key — the SPA relies on it as a success signal, so the
        # middleware must not rewrite it.
        response = client.get(SESSION_URL)
        assert response.status_code == 401
        body = response.json()
        assert "meta" in body
        assert "code" not in body

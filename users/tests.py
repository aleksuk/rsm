import pytest

from django.core.exceptions import ValidationError
from django.urls import reverse

from users.factories import UserFactory
from users.models import User


class TestUserManager:
    @pytest.mark.django_db
    def test_create_user_requires_email(self):
        with pytest.raises(ValueError):
            User.objects.create_user(email="", password="password123")

    @pytest.mark.django_db
    def test_create_user_normalizes_email_and_hashes_password(self):
        user = User.objects.create_user(
            email="Person@Example.COM", password="password123"
        )
        # normalize_email lowercases the domain part.
        assert user.email == "Person@example.com"
        assert user.password != "password123"
        assert user.check_password("password123")
        assert user.is_active is True
        assert user.is_staff is False
        assert user.is_superuser is False

    @pytest.mark.django_db
    def test_create_user_validates(self):
        with pytest.raises(ValidationError):
            User.objects.create_user(email="not-an-email", password="password123")

    @pytest.mark.django_db
    def test_create_superuser_requires_password(self):
        with pytest.raises(ValueError):
            User.objects.create_superuser(email="admin@example.com", password="")

    @pytest.mark.django_db
    def test_create_superuser_sets_staff_and_superuser(self):
        admin = User.objects.create_superuser(
            email="admin@example.com", password="password123"
        )
        assert admin.is_staff is True
        assert admin.is_superuser is True


class TestUserPermissions:
    @pytest.mark.django_db
    def test_plain_user_has_no_permissions(self):
        user = UserFactory()
        assert user.has_perm("users.change_user") is False
        assert user.has_module_perms("users") is False

    @pytest.mark.django_db
    def test_superuser_has_all_permissions(self):
        admin = User.objects.create_superuser(
            email="admin@example.com", password="password123"
        )
        assert admin.has_perm("users.change_user") is True
        assert admin.has_module_perms("users") is True


class TestUserMeApi:
    @pytest.mark.django_db
    def test_me_requires_authentication(self, client):
        response = client.get(reverse("me"))
        assert response.status_code == 403

    @pytest.mark.django_db
    def test_me_returns_current_user(self, client):
        user = UserFactory(email="me@example.com")
        client.force_login(user)

        response = client.get(reverse("me"))

        assert response.status_code == 200
        assert response.json() == {
            "id": user.id,
            "email": "me@example.com",
            "is_active": True,
            "is_staff": False,
        }

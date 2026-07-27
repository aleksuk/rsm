from django.contrib.auth.models import (
    AbstractBaseUser,
    BaseUserManager as BUM,
    PermissionsMixin,
)
from django.db import models

from common.models import BaseModel


class BaseUserManager(BUM):
    def create_user(self, email, password=None):
        """Create and save a User with the given email and password."""
        if not email:
            raise ValueError("Users must have an email address")

        user = self.model(email=self.normalize_email(email))
        user.set_password(password)
        user.full_clean()
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None):
        """Create and save a superuser with the given email and password."""
        if not password:
            raise ValueError("Superusers must have a password")

        user = self.create_user(email, password=password)
        user.is_staff = True
        user.is_superuser = True
        user.save(using=self._db)
        return user


class User(BaseModel, AbstractBaseUser, PermissionsMixin):
    email = models.EmailField(
        verbose_name="email address",
        max_length=255,
        unique=True,
    )
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)

    objects = BaseUserManager()

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []

    class Meta:
        verbose_name = "user"
        verbose_name_plural = "users"

    def __str__(self):
        return self.email

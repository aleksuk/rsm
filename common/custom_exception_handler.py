from typing import Any

from django.core.exceptions import (
    PermissionDenied,
    ValidationError as DjangoValidationError,
)
from django.http import Http404

from rest_framework import exceptions
from rest_framework.response import Response
from rest_framework.serializers import as_serializer_error
from rest_framework.status import HTTP_400_BAD_REQUEST
from rest_framework.views import exception_handler

from core.error_codes import ErrorCode
from core.exceptions import ApplicationError


def _top_level_code(exc: exceptions.APIException) -> str:
    """DRF stamps a `code` on each ErrorDetail; fall back to the exception's
    default_code (e.g. 'not_authenticated', 'permission_denied', 'not_found')."""
    code = getattr(exc.detail, "code", None)
    return str(code) if code else str(getattr(exc, "default_code", ErrorCode.ERROR))


def custom_exception_handler(exc: Exception, ctx: dict[str, Any]) -> Response | None:
    if isinstance(exc, DjangoValidationError):
        exc = exceptions.ValidationError(as_serializer_error(exc))
    if isinstance(exc, Http404):
        exc = exceptions.NotFound()
    if isinstance(exc, PermissionDenied):
        exc = exceptions.PermissionDenied()

    response = exception_handler(exc, ctx)

    if response is None:
        if isinstance(exc, ApplicationError):
            status = exc.status or HTTP_400_BAD_REQUEST
            return Response(
                {
                    "status": status,
                    "code": exc.code,
                    "message": exc.message,
                    "extra": exc.extra,
                },
                status=status,
            )
        return response

    status_code = response.status_code
    # if isinstance(response.data, (list, dict)) and "detail" not in response.data:
    #     response.data = {"details": response.data}
    if isinstance(exc, exceptions.ValidationError):
        response.data = {
            "message": "Validation error",
            "status": status_code,
            "code": ErrorCode.VALIDATION_ERROR,
            "extra": {"fields": exc.get_full_details()},
        }
    else:
        detail = exc.detail
        message = str(detail) if not isinstance(detail, (list, dict)) else "Error"
        response.data = {
            "status": status_code,
            "code": _top_level_code(exc),  # was dropped — restores the code
            "message": message,
            "extra": {},
        }
    return response

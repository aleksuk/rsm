"""Normalize django-allauth headless error responses to the app's standard shape.

allauth's headless endpoints (``/_allauth/...``) are plain Django views, so the DRF
``EXCEPTION_HANDLER`` never runs for them and they emit allauth's own error envelope
(``{status, errors: [{message, code, param}]}``) instead of the app's standard
``{status, code, message, extra: {fields}}`` shape (see
``common/custom_exception_handler.py``). This middleware rewrites allauth's *error*
responses into the standard shape so every API error looks the same to clients.
"""

import json

from core.error_codes import ErrorCode

# Matches DRF's key for errors not tied to a specific field (see
# ``exc.get_full_details()`` output), so both error origins are byte-compatible.
NON_FIELD_KEY = "non_field_errors"


def _to_standard_error(body: dict) -> dict:
    """Convert an allauth headless error body to the app's standard error shape."""
    fields: dict[str, list[dict[str, str]]] = {}
    non_field: list[dict[str, str]] = []

    for error in body.get("errors") or []:
        entry = {
            "message": error.get("message", ""),
            "code": error.get("code", ""),
        }
        param = error.get("param")
        if param:
            fields.setdefault(param, []).append(entry)
        else:
            non_field.append(entry)

    if non_field:
        fields[NON_FIELD_KEY] = non_field
        # Preserve allauth's own (useful) code, e.g. ``email_password_mismatch``.
        message = non_field[0]["message"]
        code = non_field[0]["code"] or ErrorCode.ERROR
    else:
        message = "Validation error"
        code = ErrorCode.VALIDATION_ERROR

    return {
        "status": body.get("status", 400),
        "code": code,
        "message": message,
        "extra": {"fields": fields},
    }


class AllauthErrorNormalizationMiddleware:
    """Rewrite allauth headless error responses into the standard error shape."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)

        if not request.path.startswith("/_allauth/"):
            return response
        if getattr(response, "streaming", False):
            return response
        if response.status_code < 400:
            return response
        if not response.get("Content-Type", "").startswith("application/json"):
            return response

        try:
            body = json.loads(response.content)
        except (ValueError, TypeError):
            return response

        # allauth's non-error responses (unauthenticated session, post-logout) use
        # a ``meta`` object and carry no ``errors`` key — leave those untouched; the
        # SPA relies on their 401 status as a *success* signal (see
        # ``frontend/src/modules/auth/api.ts`` logout/resetPassword).
        if not isinstance(body, dict) or "errors" not in body:
            return response

        response.content = json.dumps(_to_standard_error(body))
        response["Content-Length"] = str(len(response.content))
        return response

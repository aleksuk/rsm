import { ApiError } from "@/lib/api";

/**
 * The app's standard API error body (see `common/custom_exception_handler.py`);
 * allauth's headless errors are normalized into this shape by backend middleware.
 */
type StandardErrorBody = {
  message?: string;
  extra?: {
    fields?: Record<string, Array<{ message?: string; code?: string }>>;
  };
};

/** DRF's key for errors not tied to a specific field. */
const NON_FIELD_KEY = "non_field_errors";
const GENERIC_ERROR = "Something went wrong. Please try again.";

function errorBody(error: unknown): StandardErrorBody | null {
  return error instanceof ApiError ? (error.data as StandardErrorBody | null) : null;
}

/**
 * A single message for the form-level error banner. Server errors are shown in
 * one banner (not mapped onto individual fields); client-side Zod validation
 * still owns per-field errors. Prefers a genuine form-level (non-field) error,
 * then the first field error's message, then the top-level message, then a
 * generic fallback.
 */
export function getFormError(error: unknown): string | undefined {
  const body = errorBody(error);
  if (!body) {
    return error ? GENERIC_ERROR : undefined;
  }
  const fields = body.extra?.fields ?? {};
  const nonField = fields[NON_FIELD_KEY]?.[0]?.message;
  if (nonField) {
    return nonField;
  }
  for (const [name, list] of Object.entries(fields)) {
    const message = list?.[0]?.message;
    if (name !== NON_FIELD_KEY && message) {
      return message;
    }
  }
  return body.message ?? GENERIC_ERROR;
}

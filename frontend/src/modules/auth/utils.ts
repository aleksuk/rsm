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

/** Server validation errors keyed by field name (excludes non-field errors). */
export function getFieldErrors(error: unknown): Record<string, string> {
  const fields = errorBody(error)?.extra?.fields ?? {};
  const result: Record<string, string> = {};
  for (const [name, list] of Object.entries(fields)) {
    const message = list?.[0]?.message;
    if (name !== NON_FIELD_KEY && message) {
      result[name] = message;
    }
  }
  return result;
}

/**
 * Server field errors shaped for TanStack Form's error map, e.g.
 * `form.setErrorMap({ onSubmit: getServerErrorMap(error) })`.
 *
 * Uses the `onSubmit` slot, not `onServer`: `onServer`'s type comes from a
 * `TOnServer` generic that `validators` has no key to infer from, so it resolves
 * to `undefined` and rejects any value. `onSubmit` accepts a
 * `GlobalFormValidationError` (`{form?, fields}`) outright, and re-running client
 * validation on the next submit clears it for free.
 */
export function getServerErrorMap(error: unknown): {
  fields: Record<string, { message: string }>;
} {
  const fields: Record<string, { message: string }> = {};
  for (const [name, message] of Object.entries(getFieldErrors(error))) {
    fields[name] = { message };
  }
  return { fields };
}

/**
 * Message for the form-level error banner. Returns the non-field error, or a
 * field error the form has no input for (via `fieldNames`, so it can't go
 * unseen), else the top-level message. Returns `undefined` when every error is
 * already shown inline on a field.
 */
export function getFormError(error: unknown, fieldNames: string[] = []): string | undefined {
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
    if (name !== NON_FIELD_KEY && !fieldNames.includes(name) && message) {
      return message;
    }
  }
  if (Object.keys(fields).length > 0) {
    return undefined;
  }
  return body.message ?? GENERIC_ERROR;
}

import type { ApiErrorKind, ApiErrorShape } from "../types";

function safeJsonParse(input: unknown) {
  try {
    if (typeof input === "string") return JSON.parse(input);
    return input;
  } catch {
    return undefined;
  }
}

export function mapErrorToApiError(err: any): ApiErrorShape & { kind: ApiErrorKind } {
  const status = err?.response?.status ?? err?.status;
  const data = err?.response?.data ?? err?.data;
  const timeout = err?.code === "ECONNABORTED" || err?.message?.toLowerCase?.().includes("timeout");

  if (timeout) {
    return { kind: "timeout", status, message: "Request timed out", details: data };
  }

  if (!status) {
    return { kind: "network", status, message: err?.message || "Network error", details: data };
  }

  const payload = safeJsonParse(data);
  const message =
    payload?.message || payload?.Message || payload?.title || payload?.detail || err?.message || "Request failed";

  switch (status) {
    case 401:
      return { kind: "unauthorized", status, message, details: payload };
    case 403:
      return { kind: "forbidden", status, message, details: payload };
    case 404:
      return { kind: "not_found", status, message, details: payload };
    case 409:
      return { kind: "conflict", status, message, details: payload };
    case 422:
      return { kind: "validation", status, message, details: payload };
    default:
      return { kind: status >= 500 ? "server" : "server", status, message, details: payload };
  }
}


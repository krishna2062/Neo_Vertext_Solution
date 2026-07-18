import { DEFAULT_TIMEOUT_MS } from "./constants";
import type { ApiError } from "./types";

function safeJsonParse(input: unknown) {
  try {
    if (typeof input === "string") return JSON.parse(input);
    return input;
  } catch {
    return undefined;
  }
}

export function mapAxiosOrFetchError(err: any): ApiError {
  // axios-like
  const status = err?.response?.status ?? err?.status;
  const data = err?.response?.data ?? err?.data;
  const timeout = err?.code === "ECONNABORTED" || err?.message?.toLowerCase?.().includes("timeout");

  if (timeout) {
    return { kind: "timeout", status, message: "Request timed out" };
  }

  // network (fetch)
  if (!status) {
    return { kind: "network", message: err?.message || "Network error", details: data };
  }

  const payload = safeJsonParse(data);
  const message = payload?.message || payload?.Message || payload?.title || payload?.detail || err?.message || "Request failed";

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

async function request<T>(
  path: string,
  opts: {
    method: string;
    token?: string | null;
    headers?: Record<string, string>;
    body?: any;
    signal?: AbortSignal;
    timeoutMs?: number;
    formData?: boolean;
  }
): Promise<T> {
  const controller = new AbortController();
  const timeoutMs = opts.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const headers: Record<string, string> = {
    ...(opts.headers ?? {}),
  };

  if (opts.token) headers["Authorization"] = `Bearer ${opts.token}`;

  let body: any = undefined;
  if (opts.body !== undefined) {
    if (opts.formData) {
      body = opts.body; // FormData
    } else {
      headers["Content-Type"] = headers["Content-Type"] ?? "application/json";
      body = JSON.stringify(opts.body);
    }
  }

  try {
    const res = await fetch(path, {
      method: opts.method,
      headers,
      body,
      signal: opts.signal ?? controller.signal,
    });

    const text = await res.text();
    const json = text ? safeJsonParse(text) : undefined;

    if (!res.ok) {
      const error: any = new Error(`HTTP ${res.status}`);
      error.status = res.status;
      error.data = json ?? text;
      throw error;
    }

    return json as T;
  } catch (e) {
    const apiErr = mapAxiosOrFetchError(e);
    (apiErr as any).raw = e;
    throw apiErr;
  } finally {
    clearTimeout(timer);
  }
}

export const http = {
  get: async <T>(path: string, token?: string | null, signal?: AbortSignal) => request<T>(path, { method: "GET", token, signal }),
  post: async <T>(path: string, body?: any, token?: string | null, headers?: Record<string, string>) =>
    request<T>(path, { method: "POST", token, body, headers }),
  put: async <T>(path: string, body?: any, token?: string | null, headers?: Record<string, string>) =>
    request<T>(path, { method: "PUT", token, body, headers }),
  del: async <T = void>(path: string, token?: string | null) => request<T>(path, { method: "DELETE", token }),
  upload: async <T>(path: string, form: FormData, token?: string | null) =>
    request<T>(path, { method: "POST", token, body: form, formData: true }),
};


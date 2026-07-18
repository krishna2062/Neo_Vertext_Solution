import { httpConfig } from "./config";
import { withTimeoutMs } from "./utils/timeouts";
import { mapErrorToApiError } from "./utils/errorMapping";
import type { AuthTokens } from "./types";
import type { TokenStorage } from "./interfaces/tokenStorage";
import type { HttpClient, HttpError } from "./interfaces/httpClient";
import type { ApiErrorShape } from "./types";

function resolveToken(tokenStorage: TokenStorage, tokensOverride?: AuthTokens | null) {
  if (tokensOverride) return tokensOverride.accessToken;
  return tokenStorage.get()?.accessToken ?? null;
}

export function createHttpClient(args: {
  tokenStorage: TokenStorage;
  tokensOverride?: AuthTokens | null;
  onUnauthorized?: () => Promise<void> | void;
  onForbidden?: () => Promise<void> | void;
}): HttpClient {
  const { tokenStorage, tokensOverride, onUnauthorized, onForbidden } = args;

  async function request<T>(req: {
    url: string;
    method: "GET" | "POST" | "PUT" | "DELETE";
    body?: unknown;
    options?: {
      token?: string | null;
      headers?: Record<string, string>;
      timeoutMs?: number;
      signal?: AbortSignal;
    };
  }): Promise<T> {
    const controller = new AbortController();
    const timeoutMs = req.options?.timeoutMs ?? httpConfig.defaultTimeoutMs;

    // allow external abort
    if (req.options?.signal) {
      const external = req.options.signal;
      if (external.aborted) controller.abort();
      else {
        const onAbort = () => controller.abort();
        external.addEventListener("abort", onAbort, { once: true });
      }
    }

    const clearTimeout = withTimeoutMs(timeoutMs, controller);

    const token = req.options?.token ?? resolveToken(tokenStorage, tokensOverride);
    const headers: Record<string, string> = {
      ...(req.options?.headers ?? {}),
    };

    if (token) headers["Authorization"] = `Bearer ${token}`;

    let body: string | undefined;
    if (req.body !== undefined) {
      headers["Content-Type"] = headers["Content-Type"] ?? "application/json";
      body = JSON.stringify(req.body);
    }

    const url = httpConfig.baseUrl ? `${httpConfig.baseUrl}${req.url}` : req.url;

    try {
      const res = await fetch(url, {
        method: req.method,
        headers,
        body,
        signal: controller.signal,
      });

      const text = await res.text();
      const json = text ? (safeJsonParse(text) as unknown) : undefined;

      if (!res.ok) {
        const mapped = mapErrorToApiError({ response: { status: res.status, data: json } });
        const err: HttpError = {
          ...mapped,
          raw: json,
        };

        if (err.status === 401 || err.kind === "unauthorized") {
          await onUnauthorized?.();
        } else if (err.status === 403 || err.kind === "forbidden") {
          await onForbidden?.();
        }

        throw err;
      }

      return json as T;
    } catch (e: any) {
      const mapped = mapErrorToApiError(e);
      const err: HttpError = { ...mapped, raw: (e as any)?.data ?? e };
      throw err;
    } finally {
      clearTimeout();
    }
  }

  return { request };
}

function safeJsonParse(input: string) {
  try {
    return JSON.parse(input);
  } catch {
    return undefined;
  }
}


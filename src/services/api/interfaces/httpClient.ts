import type { ApiErrorShape } from "../types";

export type HttpRequestOptions = {
  token?: string | null;
  headers?: Record<string, string>;
  timeoutMs?: number;
  signal?: AbortSignal;
};

export interface HttpClient {
  request<T>(args: {
    url: string;
    method: "GET" | "POST" | "PUT" | "DELETE";
    body?: unknown;
    options?: HttpRequestOptions;
  }): Promise<T>;
}

export type HttpError = ApiErrorShape & { raw?: unknown };


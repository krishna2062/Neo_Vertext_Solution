export type ApiErrorKind =
  | "unauthorized"
  | "forbidden"
  | "not_found"
  | "conflict"
  | "validation"
  | "server"
  | "network"
  | "timeout";

export type ApiErrorShape = {
  kind: ApiErrorKind;
  status?: number;
  message: string;
  details?: unknown;
};

export type ValidationErrors = Record<string, string[]>;


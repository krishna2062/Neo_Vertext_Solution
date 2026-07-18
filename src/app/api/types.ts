export type ApiErrorKind =
  | "unauthorized"
  | "forbidden"
  | "not_found"
  | "conflict"
  | "validation"
  | "server"
  | "network"
  | "timeout";

export type ApiError = {
  kind: ApiErrorKind;
  status?: number;
  message: string;
  details?: unknown;
};

export type ListQuery = {
  q?: string;
  search?: string;
  page?: number; // 1-based
  pageSize?: number;
  status?: string | number;
  category?: string;
  sort?: { field: string; direction: "asc" | "desc" };
};

export type ListResult<T> = {
  items: T[];
  total?: number;
  page?: number;
  pageSize?: number;
};


export type PaginationQuery = {
  page?: number; // 1-based
  pageSize?: number;
};

export type PaginationMeta = {
  total: number;
  page: number;
  pageSize: number;
};

export type ListResult<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};


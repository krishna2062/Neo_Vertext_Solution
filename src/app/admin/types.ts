export type AdminRoleName =
  | "Super Admin"
  | "Admin"
  | "Developer"
  | "Designer"
  | "Client";

export type AdminSessionUser = {
  username: string;
  displayName: string;
  role: AdminRoleName;
};

export type AdminPermission =
  | "all"
  | "manage_users"
  | "manage_roles"
  | "manage_services"
  | "manage_portfolio"
  | "manage_blogs"
  | "manage_team"
  | "manage_media"
  | "manage_settings"
  | "manage_seo";

export type AdminSession = {
  user: AdminSessionUser;
  permissions: AdminPermission[];
  issuedAt: number;
};

export type CrudEntityBase = {
  id: string;
  createdAt: number;
  updatedAt: number;
};

export type ListQuery = {
  q?: string;
  filters?: Record<string, unknown>;
  sort?: { field: string; direction: "asc" | "desc" };
  page?: number; // 1-based
  pageSize?: number;
};

export type ListResult<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};


import type { AdminSessionUser, AdminPermission } from "../admin/types";

export type JwtAuthState = {
  accessToken: string;
  refreshToken: string;
  issuedAt: number;
  user: {
    username: string;
    displayName: string;
    role: AdminSessionUser["role"];
    permissions: AdminPermission[];
  };
};

const KEY = "neovertex_admin_jwt_v1";

export const jwtAuthStorage = {
  get(): JwtAuthState | null {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      return JSON.parse(raw) as JwtAuthState;
    } catch {
      return null;
    }
  },
  set(state: JwtAuthState, remember: boolean) {
    // We still respect remember by using localStorage vs sessionStorage.
    const target = remember ? localStorage : sessionStorage;
    try {
      target.setItem(KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  },
  clear() {
    try {
      localStorage.removeItem(KEY);
      sessionStorage.removeItem(KEY);
    } catch {
      // ignore
    }
  },
};


import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { AdminPermission, AdminSession, AdminSessionUser } from "../types";
import { AdminStorage } from "../services/adminAuth";
import { authApi } from "../../api/authApi";
import { dashboardApi } from "../../api/dashboardApi";
import { jwtAuthStorage } from "../../api/authStorage";

type AuthContextValue = {
  session: AdminSession | null;
  user: AdminSessionUser | null;
  permissions: AdminPermission[];
  isAuthenticated: boolean;
  accessToken: string | null;
  refreshToken: string | null;
  login: (usernameOrEmail: string, password: string, remember: boolean) => Promise<{ ok: true } | { ok: false; error: string }>;
  logout: () => Promise<void>;
  hasPermission: (perm: AdminPermission) => boolean;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function mapUserToAdminSession(user: any): { user: AdminSessionUser; permissions: AdminPermission[] } {
  // Backend returns roles as ClaimTypes.Role values; they are role names.
  // Current admin UI expects a single role + a permissions array.
  // This project previously used mock permissions.
  // We map Admin/roles to UI permissions in a conservative way.
  const roleName = (user?.roles?.[0] ?? "User") as string;

  const roleMap: Record<string, AdminSessionUser["role"]> = {
    "Super Admin": "Super Admin",
    Admin: "Admin",
    Developer: "Developer",
    Designer: "Designer",
    Client: "Client",
    User: "Client",
  };

  const uiRole = roleMap[roleName] ?? "Client";

  // Map UI permissions based on role.
  const permissionsByRole: Record<string, AdminPermission[]> = {
    "Super Admin": ["all"],
    Admin: ["manage_users", "manage_roles", "manage_services", "manage_portfolio", "manage_blogs", "manage_team", "manage_media", "manage_settings", "manage_seo"],
    Developer: ["manage_projects" as any, "manage_services" as any],
    Designer: ["manage_media", "manage_blogs" as any],
    Client: [],
  };

  const permissions = (permissionsByRole[roleName] ?? []) as AdminPermission[];

  return {
    user: {
      username: user?.username ?? "admin",
      displayName: user?.username ?? "Admin",
      role: uiRole,
    },
    permissions,
  };
}

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);

  useEffect(() => {
    const stored = jwtAuthStorage.get();
    if (stored) {
      setAccessToken(stored.accessToken);
      setRefreshToken(stored.refreshToken);
      setSession({
        issuedAt: stored.issuedAt,
        user: {
          username: stored.user.username,
          displayName: stored.user.displayName,
          role: stored.user.role,
        },
        permissions: stored.user.permissions,
      });
    } else {
      // fallback to legacy storage (non-JWT)
      const s = AdminStorage.get();
      if (s) setSession(s);
    }
  }, []);

  const permissions = session?.permissions ?? [];
  const user = session?.user ?? null;

  const login: AuthContextValue["login"] = async (usernameOrEmail, password, remember) => {
    try {
      // Backend expects email; current UI provides username.
      // We send username as email. If backend uses email-only login, admin should use email in username field.
      const res = await authApi.login({ email: usernameOrEmail, password });

      setAccessToken(res.token);
      setRefreshToken(res.refreshToken);

      const mapped = mapUserToAdminSession(res.user);
      const newSession: AdminSession = {
        issuedAt: Date.now(),
        user: mapped.user,
        permissions: mapped.permissions,
      };

      // Persist
      jwtAuthStorage.set({
        accessToken: res.token,
        refreshToken: res.refreshToken,
        issuedAt: newSession.issuedAt,
        user: {
          username: newSession.user.username,
          displayName: newSession.user.displayName,
          role: newSession.user.role,
          permissions: newSession.permissions,
        },
      }, remember);

      // Keep legacy storage in sync
      AdminStorage.set(newSession, remember);

      setSession(newSession);

      // Prove token works (optional, lightweight)
      await dashboardApi.stats(res.token);

      return { ok: true };
    } catch (e: any) {
      const msg = e?.message || "Login failed";
      return { ok: false, error: msg };
    }
  };

  const logout = async () => {
    try {
      if (accessToken) {
        await authApi.logout(accessToken);
      }
    } catch {
      // ignore
    } finally {
      setSession(null);
      setAccessToken(null);
      setRefreshToken(null);
      jwtAuthStorage.clear();
      AdminStorage.clear();
    }
  };

  const hasPermission = (perm: AdminPermission) => {
    if (permissions.includes("all")) return true;
    return permissions.includes(perm);
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user,
      permissions,
      isAuthenticated: !!session && !!accessToken,
      accessToken,
      refreshToken,
      login,
      logout,
      hasPermission,
    }),
    [session, permissions, accessToken, refreshToken]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAdminAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAdminAuth must be used within AdminAuthProvider");
  return ctx;
}



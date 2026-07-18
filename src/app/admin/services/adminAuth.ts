import type { AdminSession } from "../types";

// Legacy key kept for compatibility (if any existing data remains).
const KEY = "neovertex_admin_session_v1";

export const AdminStorage = {
  get(): AdminSession | null {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      return JSON.parse(raw) as AdminSession;
    } catch {
      return null;
    }
  },
  set(session: AdminSession, remember: boolean) {
    const target = remember ? localStorage : sessionStorage;
    try {
      target.setItem(KEY, JSON.stringify(session));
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



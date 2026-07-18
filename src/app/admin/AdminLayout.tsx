import React, { useEffect, useMemo, useState } from "react";
import { Outlet, useNavigate } from "react-router";
import { Bell, ChevronLeft, LayoutDashboard, Search, Settings, Sun, Moon, Menu, X, Star, User } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useAdminAuth } from "./hooks/useAdminAuth";

type NavItem = {
  id: string;
  label: string;
  icon: React.ReactNode;
};

export function AdminLayout() {
  const { logout, user } = useAdminAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [dark, setDark] = useState(true);
  
  // Get current path to determine active nav item
  const currentPath = window.location.pathname;

  useEffect(() => {
    // Keep parity with existing implementation: always set dark root class.
    document.documentElement.classList.add("dark");
    setDark(true);
  }, []);

  const nav: NavItem[] = useMemo(
    () => [
      { id: "/admin/dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
      { id: "/admin/projects", label: "Projects", icon: <Star className="w-4 h-4" /> },
      { id: "/admin/services", label: "Services", icon: <Settings className="w-4 h-4" /> },
      { id: "/admin/clients", label: "Clients", icon: <LayoutDashboard className="w-4 h-4" /> },
      { id: "/admin/blog", label: "Blog", icon: <Settings className="w-4 h-4" /> },
      { id: "/admin/team", label: "Team", icon: <Settings className="w-4 h-4" /> },
      { id: "/admin/orders", label: "Orders", icon: <Settings className="w-4 h-4" /> },
      { id: "/admin/users", label: "Users", icon: <Settings className="w-4 h-4" /> },
      { id: "/admin/messages", label: "Messages", icon: <Settings className="w-4 h-4" /> },
      { id: "/admin/settings", label: "Settings", icon: <Settings className="w-4 h-4" /> },
      { id: "/admin/profile", label: "Profile", icon: <Settings className="w-4 h-4" /> },
    ],
    []
  );
  
  const getActiveId = () => {
    if (currentPath === "/admin" || currentPath === "/admin/dashboard") return "/admin/dashboard";
    return currentPath;
  };
  
  const active = getActiveId();

  const sidebar = (
    <>
      <div className="p-4 pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,.05)" }}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)" }}>
            <div className="w-2.5 h-2.5 border-[1.5px] border-white rounded-sm" style={{ transform: "rotate(45deg)" }} />
          </div>
          {!collapsed && (
            <div>
              <div className="text-white font-bold text-xs display">NeoVertex</div>
              <div className="text-[10px]" style={{ color: "#4b4b6a" }}>Admin CMS</div>
            </div>
          )}
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {nav.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              navigate(item.id);
              setMobileOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left cursor-pointer transition-all ${active === item.id ? "sb-active" : "sb-link"}`}
            aria-label={item.label}
          >
            {item.icon}
            {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-3 pb-5" style={{ borderTop: "1px solid rgba(255,255,255,.05)" }}>
        {!collapsed && (
          <div className="flex items-center gap-3 px-3 py-2.5 mb-2">
            <div className="w-8 h-8 rounded-xl overflow-hidden" style={{ border: "1px solid rgba(124,58,237,.3)" }}>
              <img src={"images/rahul.jpeg"} alt={user?.displayName ?? "Admin"} className="w-full h-full object-cover" />
            </div>
            <div className="min-w-0">
              <div className="text-white text-xs font-semibold truncate">{user?.displayName ?? "Admin"}</div>
              <div className="text-[10px] truncate" style={{ color: "#4b4b6a" }}>{user?.role ?? "Super Admin"}</div>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <button
            className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs sb-link cursor-pointer justify-center ${collapsed ? "" : ""}`}
            onClick={() => {
              logout();
              navigate("/admin/login");
            }}
            aria-label="Logout"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            {!collapsed && <span>Logout</span>}
          </button>
          {!collapsed && (
            <button
              className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs sb-link cursor-pointer"
              onClick={() => navigate("/")}
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Back to Site
            </button>
          )}
        </div>
      </div>
    </>
  );

  return (
    <div className="flex" style={{ background: "#060614", color: "#f0f0ff", minHeight: "100vh" }}>
      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 88 : 230 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="fixed left-0 top-0 bottom-0 z-30 hidden md:flex flex-col"
        style={{ background: "#08081a", borderRight: "1px solid rgba(255,255,255,.06)" }}
      >
        {sidebar}
      </motion.aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ background: "rgba(6,6,20,.98)", backdropFilter: "blur(24px)" }}
          >
            <div className="flex h-full">
              <div className="w-[85%] max-w-xs" style={{ background: "#08081a" }}>
                {sidebar}
              </div>
              <button className="flex-1" aria-label="Close mobile menu" onClick={() => setMobileOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="w-full" style={{ marginLeft: collapsed ? 88 : 230 }}>
        <header
          className="sticky top-0 z-20 flex items-center justify-between px-6 py-4"
          style={{ background: "rgba(6,6,20,.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,.05)" }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <button
              className="md:hidden w-9 h-9 gc rounded-xl flex items-center justify-center"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="text-white font-bold display truncate">Admin CMS</div>
              <div className="text-[10px] truncate" style={{ color: "#4b4b6a" }}>NeoVertexSolution · Enterprise Dashboard</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden lg:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#4b4b6a" }} />
              <input
                aria-label="Global admin search"
                placeholder="Search…"
                className="pl-9 pr-4 py-2 rounded-xl text-sm text-white"
                style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)", width: 220 }}
                onChange={() => {
                  // kept functional per section search; this global bar is a UI placeholder.
                }}
              />
            </div>

            <button className="gc px-3 py-2 rounded-xl flex items-center gap-1.5 text-xs text-slate-400 cursor-pointer hover:text-white transition-colors" aria-label="Notifications">
              <Bell className="w-3.5 h-3.5" /> Notifications
            </button>

            <button
              className="w-9 h-9 gc rounded-xl flex items-center justify-center cursor-pointer"
              onClick={() => setCollapsed((v) => !v)}
              aria-label="Toggle sidebar"
            >
              <Sun className="w-4 h-4 text-slate-400" />
            </button>

            <div className="w-9 h-9 rounded-xl overflow-hidden" style={{ border: "1px solid rgba(124,58,237,.3)" }}>
              <img src={"images/rahul.jpeg"} alt="Admin" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        <div className="p-6" style={{ overflow: "hidden" }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}


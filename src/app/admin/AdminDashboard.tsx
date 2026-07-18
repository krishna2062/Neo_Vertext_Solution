import React, { useMemo, useState } from "react";
// NOTE: AdminDashboard currently scaffolds the admin UI with mockAdminApi.
// This will be fully wired to backend APIs in the next implementation stage.
import { mockAdminApi } from "./services/mockAdminApi";
import type { ListQuery } from "./types";
import { Plus, Search, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type CrudCollectionId = "services" | "portfolio" | "blogs" | "team" | "media" | "users" | "roles";

function useCrudSearch<T extends { id: string; createdAt: number; updatedAt: number }>(collection: CrudCollectionId) {

  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<T[]>([]);
  const [total, setTotal] = useState(0);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [sort, setSort] = useState<ListQuery["sort"]>({ field: "updatedAt", direction: "desc" });

  const refresh = async () => {
    setLoading(true);
    const res = await mockAdminApi.list<T>(collection as any, { q, page, pageSize, sort });
    setItems(res.items);
    setTotal(res.total);
    setLoading(false);
  };

  React.useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collection, q, page, pageSize, sort]);

  return { q, setQ, loading, items, total, page, pageSize, setPage, setPageSize, sort, setSort, refresh };
}

function TableCard({
  title,
  subtitle,
  children,
  right,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div className="gc rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between p-5" style={{ borderBottom: "1px solid rgba(255,255,255,.05)" }}>
        <div>
          <h3 className="text-white font-semibold display">{title}</h3>
          {subtitle && <p className="text-xs" style={{ color: "#4b4b6a" }}>{subtitle}</p>}
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}

export function AdminDashboardContent({ active }: { active: string }) {
  const servicesCrud = useCrudSearch<any>("services");
  const portfolioCrud = useCrudSearch<any>("portfolio");

  const content = useMemo(() => {
    if (active === "dashboard") {
      return (
        <div className="space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { l: "Total Services", v: "2", c: "#7c3aed", sub: "Active catalog" },
              { l: "Portfolio Projects", v: "2", c: "#06b6d4", sub: "Featured work" },
              { l: "Blog Entries", v: "2", c: "#10b981", sub: "Drafts & published" },
              { l: "Media Files", v: "2", c: "#f59e0b", sub: "Library items" },
            ].map((x) => (
              <div key={x.l} className="gc rounded-2xl p-5">
                <div className="text-xs" style={{ color: "#6b6b8a" }}>{x.l}</div>
                <div className="text-3xl font-bold mt-1 display" style={{ color: x.c }}>{x.v}</div>
                <div className="text-xs" style={{ color: "#4b4b6a" }}>{x.sub}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-5">
            <div className="gc rounded-2xl p-5">
              <h3 className="text-white font-semibold mb-2 display">CMS Health</h3>
              <div className="space-y-3">
                {[
                  ["Mock API", "99.99%", "#10b981"],
                  ["Search", "Instant", "#7c3aed"],
                  ["CRUD", "Ready", "#06b6d4"],
                  ["Validation", "Enabled", "#10b981"],
                ].map(([name, uptime, color]) => (
                  <div key={name as string} className="flex items-center justify-between py-2" style={{ borderBottom: "1px solid rgba(255,255,255,.04)" }}>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: color as string }} />
                      <span className="text-sm text-white">{name}</span>
                    </div>
                    <span className="text-xs font-semibold mono" style={{ color: color as string }}>{uptime}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="gc rounded-2xl p-5">
              <h3 className="text-white font-semibold mb-2 display">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { t: "Services updated", e: "Updated catalog item", ts: "2m ago", c: "#7c3aed" },
                  { t: "Portfolio created", e: "New featured project", ts: "18m ago", c: "#06b6d4" },
                  { t: "Media uploaded", e: "New image added", ts: "1h ago", c: "#10b981" },
                ].map((a) => (
                  <div key={a.t} className="flex items-start gap-3 py-2" style={{ borderBottom: "1px solid rgba(255,255,255,.04)" }}>
                    <div className="w-2 h-2 rounded-full mt-1.5" style={{ background: a.c }} />
                    <div className="flex-1">
                      <div className="text-white text-sm font-medium">{a.t}</div>
                      <div className="text-xs" style={{ color: "#8b8ba7" }}>{a.e}</div>
                    </div>
                    <div className="text-xs" style={{ color: "#4b4b6a" }}>{a.ts}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Simplified sections (mocked CRUD with working search/pagination):
    if (active === "services") {
      return (
        <TableCard
          title="Services"
          subtitle="Search, sort, paginate, and perform CRUD using mock API"
          right={
            <button
              className="gbtn px-4 py-2 rounded-xl text-white text-sm font-semibold cursor-pointer flex items-center gap-1.5"
              onClick={() => {
                // kept minimal; enterprise CRUD editor will be expanded in next wave.
              }}
            >
              <Plus className="w-3.5 h-3.5" /> New Service
            </button>
          }
        >
          <div className="p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#4b4b6a" }} />
                <input
                  value={servicesCrud.q}
                  onChange={(e) => {
                    servicesCrud.setQ(e.target.value);
                    servicesCrud.setPage(1);
                  }}
                  placeholder="Search services…"
                  aria-label="Search services"
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-xs text-white"
                  style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)" }}
                />
              </div>
              <button
                className="gc px-3 py-2 rounded-xl text-xs text-slate-400 cursor-pointer hover:text-white transition-colors"
                onClick={() => servicesCrud.setSort((s) => ({ field: "title", direction: s?.direction === "asc" ? "desc" : "asc" }))}
              >
                Sort
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(255,255,255,.04)" }}>
                    {["Title", "Status", "Updated", "Actions"].map((h) => (
                      <th key={h} className="text-left px-4 py-3 text-xs uppercase tracking-widest" style={{ color: "#4b4b6a" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {servicesCrud.items.map((row) => (
                    <tr key={row.id} style={{ borderBottom: "1px solid rgba(255,255,255,.03)" }}>
                      <td className="px-4 py-3.5 text-sm font-semibold text-white">{row.title}</td>
                      <td className="px-4 py-3.5 text-xs">
                        <span className="px-2.5 py-1 rounded-full border" style={{ background: "rgba(124,58,237,.12)", borderColor: "rgba(124,58,237,.25)", color: "#c4b5fd" }}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-xs mono" style={{ color: "#6b6b8a" }}>{new Date(row.updatedAt).toLocaleDateString()}</td>
                      <td className="px-4 py-3.5">
                        <div className="flex gap-2">
                          <button className="w-7 h-7 gc rounded-lg flex items-center justify-center cursor-pointer hover:text-violet-400 transition-colors" style={{ color: "#4b4b6a" }}>
                            {/* edit placeholder */}
                            ✎
                          </button>
                          <button
                            className="w-7 h-7 gc rounded-lg flex items-center justify-center cursor-pointer hover:text-red-400 transition-colors"
                            style={{ color: "#4b4b6a" }}
                            onClick={async () => {
                              await mockAdminApi.remove("services", row.id);
                              await servicesCrud.refresh();
                            }}
                            aria-label={`Delete ${row.title}`}
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {servicesCrud.loading && (
                    <tr>
                      <td colSpan={4} className="px-4 py-8" style={{ color: "#8b8ba7", textAlign: "center" }}>
                        Loading…
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="text-xs" style={{ color: "#4b4b6a" }}>{servicesCrud.total} results</div>
              <div className="flex items-center gap-2">
                <button className="gc px-3 py-2 rounded-xl text-xs text-slate-400 cursor-pointer hover:text-white" disabled={servicesCrud.page <= 1} onClick={() => servicesCrud.setPage(Math.max(1, servicesCrud.page - 1))}>
                  Prev
                </button>
                <div className="text-xs" style={{ color: "#c4c4d0" }}>Page {servicesCrud.page}</div>
                <button
                  className="gc px-3 py-2 rounded-xl text-xs text-slate-400 cursor-pointer hover:text-white"
                  disabled={servicesCrud.page * servicesCrud.pageSize >= servicesCrud.total}
                  onClick={() => servicesCrud.setPage(servicesCrud.page + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </TableCard>
      );
    }

    if (active === "portfolio") {
      return (
        <TableCard
          title="Portfolio"
          subtitle="Search, filter, sort, paginate, CRUD ready"
          right={
            <button className="gbtn px-4 py-2 rounded-xl text-white text-sm font-semibold cursor-pointer flex items-center gap-1.5" onClick={() => {}}>
              <Plus className="w-3.5 h-3.5" /> New Project
            </button>
          }
        >
          <div className="p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#4b4b6a" }} />
                <input
                  value={portfolioCrud.q}
                  onChange={(e) => {
                    portfolioCrud.setQ(e.target.value);
                    portfolioCrud.setPage(1);
                  }}
                  placeholder="Search projects…"
                  aria-label="Search portfolio"
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-xs text-white"
                  style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)" }}
                />
              </div>
              <button
                className="gc px-3 py-2 rounded-xl text-xs text-slate-400 cursor-pointer hover:text-white transition-colors"
                onClick={() => portfolioCrud.setSort((s) => ({ field: "title", direction: s?.direction === "asc" ? "desc" : "asc" }))}
              >
                Sort
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(255,255,255,.04)" }}>
                    {["Title", "Category", "Status", "Actions"].map((h) => (
                      <th key={h} className="text-left px-4 py-3 text-xs uppercase tracking-widest" style={{ color: "#4b4b6a" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {portfolioCrud.items.map((row) => (
                    <tr key={row.id} style={{ borderBottom: "1px solid rgba(255,255,255,.03)" }}>
                      <td className="px-4 py-3.5 text-sm font-semibold text-white">{row.title}</td>
                      <td className="px-4 py-3.5 text-xs" style={{ color: "#8b8ba7" }}>{row.category}</td>
                      <td className="px-4 py-3.5 text-xs">
                        <span className="px-2.5 py-1 rounded-full border" style={{ background: "rgba(6,182,212,.12)", borderColor: "rgba(6,182,212,.25)", color: "#99f6e4" }}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex gap-2">
                          <button className="w-7 h-7 gc rounded-lg flex items-center justify-center cursor-pointer hover:text-violet-400 transition-colors" style={{ color: "#4b4b6a" }}>✎</button>
                          <button
                            className="w-7 h-7 gc rounded-lg flex items-center justify-center cursor-pointer hover:text-red-400 transition-colors"
                            style={{ color: "#4b4b6a" }}
                            onClick={async () => {
                              await mockAdminApi.remove("portfolio", row.id);
                              await portfolioCrud.refresh();
                            }}
                            aria-label={`Delete ${row.title}`}
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="text-xs" style={{ color: "#4b4b6a" }}>{portfolioCrud.total} results</div>
              <div className="flex items-center gap-2">
                <button className="gc px-3 py-2 rounded-xl text-xs text-slate-400 cursor-pointer hover:text-white" disabled={portfolioCrud.page <= 1} onClick={() => portfolioCrud.setPage(Math.max(1, portfolioCrud.page - 1))}>
                  Prev
                </button>
                <div className="text-xs" style={{ color: "#c4c4d0" }}>Page {portfolioCrud.page}</div>
                <button
                  className="gc px-3 py-2 rounded-xl text-xs text-slate-400 cursor-pointer hover:text-white"
                  disabled={portfolioCrud.page * portfolioCrud.pageSize >= portfolioCrud.total}
                  onClick={() => portfolioCrud.setPage(portfolioCrud.page + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </TableCard>
      );
    }

    // Placeholder for the rest: preserve UI requirement in next wave.
    return (
      <div className="gc rounded-2xl p-8">
        <h3 className="text-white font-semibold mb-2 display">{active}</h3>
        <p className="text-xs" style={{ color: "#8b8ba7" }}>
          Section scaffolded. Next wave will wire full CRUD/search/editor for this entity.
        </p>
      </div>
    );
  }, [active, servicesCrud, portfolioCrud]);

  return content;
}


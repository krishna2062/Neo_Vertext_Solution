import type { AdminSession, CrudEntityBase, ListQuery, ListResult } from "../types";

const uid = () => Math.random().toString(16).slice(2) + Date.now().toString(16);

type Entity = CrudEntityBase & Record<string, any>;

type Store = {
  services: Entity[];
  portfolio: Entity[];
  blogs: Entity[];
  team: Entity[];
  media: Entity[];
  users: Entity[];
  roles: Entity[];
  settings: Entity[];
  seo: Entity[];
};

const now = () => Date.now();

const seed = (): Store => {
  const base = (x: Record<string, any>) => ({ id: uid(), createdAt: now(), updatedAt: now(), ...x });

  return {
    services: [
      base({ title: "Software Development", desc: "Enterprise-grade software built for scale." , color: "#7c3aed", status: "Active" }),
      base({ title: "AI & Machine Learning", desc: "LLM integrations, NLP, and intelligent agents.", color: "#a855f7", status: "Active" }),
    ],
    portfolio: [
      base({ title: "NeuroCommerce AI", category: "E-Commerce & AI", metric: "340% revenue growth", color: "#7c3aed", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&h=440&fit=crop&auto=format", desc: "AI-powered e-commerce platform with personalised recommendations.", status: "Active", tags: ["React","OpenAI"] }),
      base({ title: "HealthSync Platform", category: "Healthcare SaaS", metric: "200+ hospitals", color: "#06b6d4", image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=700&h=440&fit=crop&auto=format", desc: "Healthcare management SaaS with real-time monitoring.", status: "Active", tags: ["Next.js","AWS"] }),
    ],
    blogs: [
      base({ title: "Building Production-Ready AI Agents", category: "AI & ML", excerpt: "Deep dive into autonomous AI agents.", date: "Jan 8, 2025", readTime: "8 min", status: "Published" }),
      base({ title: "Microservices at Scale", category: "Architecture", excerpt: "Patterns and anti-patterns from 150+ deployments.", date: "Jan 2, 2025", readTime: "12 min", status: "Draft" }),
    ],
    team: [
      base({ name: "Rahul Pal", role: "Founder & CEO", bio: "Visionary leader", image: "images/rahul.jpeg", skills: ["AI Strategy","Product Vision"], status: "Active" }),
      base({ name: "Abina Bhusal", role: "Head of Product Design", bio: "Award-winning UX designer", image: "images/abina.jpeg", skills: ["Design Systems"], status: "Active" }),
    ],
    media: [
      base({ filename: "project-image-1.jpg", sizeLabel: "1.2 MB", type: "JPG", url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop", status: "Active" }),
      base({ filename: "project-image-2.jpg", sizeLabel: "980 KB", type: "JPG", url: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=300&h=200&fit=crop", status: "Active" }),
    ],
    users: [
      base({ name: "Rahul Pal", email: "rahul@neovertex.io", role: "Super Admin", status: "Active" }),
      base({ name: "Sarah Johnson", email: "sarah@client.com", role: "Client", status: "Active" }),
    ],
    roles: [
      base({ name: "Super Admin", permissions: ["all"], usersCount: 1 }),
      base({ name: "Admin", permissions: ["manage_users","manage_roles","manage_services","manage_portfolio","manage_blogs","manage_team","manage_media","manage_settings","manage_seo"], usersCount: 2 }),
    ],
    settings: [
      base({ companyName: "NeoVertexSolution", tagline: "Engineering Intelligent Digital Experiences", supportEmail: "support@neovertex.io" }),
    ],
    seo: [
      base({ siteTitle: "NeoVertexSolution — Engineering Intelligent Digital Experiences", metaDescription: "Global Software Development & AI Technology Company.", keywords: "software development, AI", canonicalUrl: "https://neovertex.io", ogImageUrl: "https://neovertex.io/og-image.png" }),
    ],
  };
};

let store = seed();

const delay = (ms = 450) => new Promise((r) => setTimeout(r, ms));

const normalizeQuery = (q?: string) => (q ?? "").toLowerCase().trim();

const matchesQuery = (item: Entity, q?: string) => {
  const qq = normalizeQuery(q);
  if (!qq) return true;
  const blob = Object.values(item)
    .filter((v) => typeof v === "string" || typeof v === "number" || Array.isArray(v))
    .map((v) => {
      if (Array.isArray(v)) return v.join(" ");
      return String(v);
    })
    .join(" ")
    .toLowerCase();
  return blob.includes(qq);
};

const applySort = (items: Entity[], sort?: ListQuery["sort"]) => {
  if (!sort?.field) return items;
  const { field, direction } = sort;
  const mult = direction === "desc" ? -1 : 1;
  return [...items].sort((a, b) => {
    const av = a[field];
    const bv = b[field];
    if (typeof av === "number" && typeof bv === "number") return (av - bv) * mult;
    return String(av ?? "").localeCompare(String(bv ?? "")) * mult;
  });
};

const applyPagination = (items: Entity[], page = 1, pageSize = 10): ListResult<Entity> => {
  const total = items.length;
  const p = Math.max(1, page);
  const ps = Math.max(1, pageSize);
  const start = (p - 1) * ps;
  const paged = items.slice(start, start + ps);
  return { items: paged, total, page: p, pageSize: ps };
};

export type AdminLoginResult = {
  ok: true;
  session: AdminSession;
} | { ok: false; error: string };

export const mockAdminApi = {
  async login(username: string, password: string): Promise<AdminLoginResult> {
    await delay(420);
    if (username === "neovertex" && password === "neovertx2026") {
      const session: AdminSession = {
        issuedAt: Date.now(),
        user: {
          username,
          displayName: "NeoVertex Admin",
          role: "Super Admin",
        },
        permissions: ["all"],
      };
      return { ok: true, session };
    }
    return { ok: false, error: "Invalid username or password." };
  },

  async list<T extends Entity>(collection: keyof Store, query: ListQuery = {}): Promise<ListResult<T>> {
    await delay(320);
    const { q, sort, page = 1, pageSize = 10 } = query;
    const items = store[collection] as Entity[];
    const filtered = items.filter((it) => matchesQuery(it, q));
    const sorted = applySort(filtered, sort);
    return applyPagination(sorted, page, pageSize) as ListResult<T>;
  },

  async create<T extends Entity>(collection: keyof Store, payload: Omit<T, "id" | "createdAt" | "updatedAt">): Promise<T> {
    await delay(420);
    const item = { id: uid(), createdAt: now(), updatedAt: now(), ...(payload as any) } as T;
    store[collection] = [item as any, ...(store[collection] as any[])];
    return item;
  },

  async update<T extends Entity>(collection: keyof Store, id: string, payload: Partial<T>): Promise<T> {
    await delay(420);
    const items = store[collection] as Entity[];
    const idx = items.findIndex((x) => x.id === id);
    if (idx === -1) throw new Error("Not found");
    const updated = { ...items[idx], ...(payload as any), updatedAt: now() } as T;
    items[idx] = updated as any;
    return updated;
  },

  async remove(collection: keyof Store, id: string): Promise<void> {
    await delay(350);
    store[collection] = (store[collection] as Entity[]).filter((x) => x.id !== id);
  },

  async getSettings() {
    await delay(250);
    return store.settings[0] as Entity;
  },

  async updateSettings(payload: Record<string, any>) {
    await delay(420);
    const current = store.settings[0];
    store.settings[0] = { ...current, ...payload, updatedAt: now() } as Entity;
    return store.settings[0] as Entity;
  },

  async getSeo() {
    await delay(250);
    return store.seo[0] as Entity;
  },

  async updateSeo(payload: Record<string, any>) {
    await delay(420);
    const current = store.seo[0];
    store.seo[0] = { ...current, ...payload, updatedAt: now() } as Entity;
    return store.seo[0] as Entity;
  },

  // For later API wiring: we keep the adapter contract at the edge.
};

export type MockAdminApi = typeof mockAdminApi;


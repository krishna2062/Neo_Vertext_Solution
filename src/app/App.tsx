import React, { useEffect, useMemo, useRef, useState } from "react";
import { Routes, Route, Navigate, useLocation, Link, useNavigate } from "react-router";
import { PageLoader } from "./components/effects/PageLoader";
import LiveDeveloperWorkspace from "./components/hero/LiveDeveloperWorkspace";
import { AdminAuthProvider } from "./admin/hooks/useAdminAuth";
import { AdminLoginPage } from "./admin/AdminLoginPage";
import { AdminLayout } from "./admin/AdminLayout";
import { AdminDashboardPage } from "./admin/pages/AdminDashboardPage";
import { AdminUsersPage } from "./admin/pages/AdminUsersPage";
import { AdminClientsPage } from "./admin/pages/AdminClientsPage";
import { AdminProjectsPage } from "./admin/pages/AdminProjectsPage";
import { AdminServicesPage } from "./admin/pages/AdminServicesPage";
import { AdminBlogPage } from "./admin/pages/AdminBlogPage";
import { AdminOrdersPage } from "./admin/pages/AdminOrdersPage";
import { AdminMessagesPage } from "./admin/pages/AdminMessagesPage";
import { AdminTeamPage } from "./admin/pages/AdminTeamPage";
import { AdminSettingsPage } from "./admin/pages/AdminSettingsPage";
import { AdminProfilePage } from "./admin/pages/AdminProfilePage";





import {
  Menu, X, ArrowRight, Star, Check, ChevronDown, Plus, Minus,
  Code2, Brain, Cloud, Shield, Smartphone, Globe, Database, Cpu,
  BarChart3, Settings, Users, FileText, Lock, Bell,
  Search, TrendingUp, Activity, DollarSign, Layers, Zap, Terminal,
  GitBranch, Server, Mail, Phone, MapPin, Linkedin, Github, Twitter,
  Sun, Moon, Play, ExternalLink, Package, Briefcase, MessageSquare,
  MoreHorizontal, Edit, Trash2, CheckCircle, Clock, Upload,
  Layout, Award, Crosshair, ChevronLeft, ChevronRight, Filter, Image
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const G = `
  @keyframes aur1 { 0%,100%{transform:translate(0,0) scale(1);opacity:.35} 40%{transform:translate(40px,-60px) scale(1.12);opacity:.55} 80%{transform:translate(-30px,25px) scale(.92);opacity:.25} }
  @keyframes aur2 { 0%,100%{transform:translate(0,0) scale(1);opacity:.28} 35%{transform:translate(-50px,40px) scale(1.08);opacity:.45} 75%{transform:translate(35px,-30px) scale(.95);opacity:.2} }
  @keyframes aur3 { 0%,100%{transform:translate(0,0) scale(1);opacity:.2} 50%{transform:translate(20px,30px) scale(1.15);opacity:.35} }
  @keyframes float  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-18px)} }
  @keyframes float2 { 0%,100%{transform:translateY(-8px)} 50%{transform:translateY(10px)} }
  @keyframes float3 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
  @keyframes pglow { 0%,100%{opacity:.3} 50%{opacity:.7} }
  @keyframes mrq { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
  @keyframes beam { 0%{left:-100%} 100%{left:200%} }
  @keyframes spin-slow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

  .aa1{animation:aur1 14s ease-in-out infinite}
  .aa2{animation:aur2 18s ease-in-out infinite}
  .aa3{animation:aur3 22s ease-in-out infinite}
  .af {animation:float  7s ease-in-out infinite}
  .af2{animation:float2 9s ease-in-out infinite}
  .af3{animation:float3 11s ease-in-out infinite}
  .apg{animation:pglow 4s ease-in-out infinite}
  .amrq{animation:mrq 45s linear infinite}
  .asl{animation:spin-slow 30s linear infinite}

  .gc{background:rgba(10,10,30,.55);border:1px solid rgba(255,255,255,.08);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
  .gcb{background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.06);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
  .gcs{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px)}

  .gt{background:linear-gradient(130deg,#a78bfa,#818cf8 50%,#67e8f9);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .gt2{background:linear-gradient(130deg,#f0abfc,#a78bfa 60%,#818cf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}

  .gbtn{background:linear-gradient(135deg,#7c3aed,#4f46e5);transition:all .25s ease}
  .gbtn:hover{background:linear-gradient(135deg,#6d28d9,#4338ca);transform:translateY(-2px);box-shadow:0 10px 35px rgba(124,58,237,.45)}

  .hc{transition:all .3s ease}
  .hc:hover{transform:translateY(-5px);border-color:rgba(124,58,237,.3)!important;box-shadow:0 20px 60px rgba(124,58,237,.13)}

  .dot-bg{background-image:radial-gradient(rgba(255,255,255,.07) 1px,transparent 1px);background-size:22px 22px}
  .grid-bg{background-image:linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px);background-size:55px 55px}

  .mono{font-family:'JetBrains Mono',monospace}
  .display{font-family:'Plus Jakarta Sans',sans-serif}

  body{font-family:'Inter',sans-serif}
  h1,h2,h3,h4,h5,h6{font-family:'Plus Jakarta Sans',sans-serif}

  ::-webkit-scrollbar{width:5px}
  ::-webkit-scrollbar-track{background:#060614}
  ::-webkit-scrollbar-thumb{background:rgba(124,58,237,.35);border-radius:10px}

  input:focus,textarea:focus,select:focus{border-color:rgba(124,58,237,.5)!important;outline:none}

  .beam-wrap{position:relative;overflow:hidden}
  .beam-wrap::after{content:'';position:absolute;top:0;left:-100%;width:55%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.05),transparent);animation:beam 3.5s ease-in-out infinite;animation-delay:var(--bd,0s);pointer-events:none}

  .sb-active{background:rgba(124,58,237,.15);color:#c4b5fd;border-left:2px solid #7c3aed}
  .sb-link{transition:all .2s;border-left:2px solid transparent;color:#6b7280}
  .sb-link:hover{background:rgba(255,255,255,.04);color:#e2e8f0}

  .clip2{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
`;

// ─── DATA ─────────────────────────────────────────────────────────────────────
const SERVICES = [
  { icon: Code2,     title: "Custom Software Development", desc: "We build tailored software that fits your workflows—designed for reliability, scalability, and long-term maintainability.", color: "#7c3aed" },
  { icon: Globe,     title: "Web Development",           desc: "Modern web applications with clean UX, strong performance, and SEO-friendly foundations using contemporary React-based stacks.", color: "#4f46e5" },
  { icon: Smartphone, title: "Mobile App Development",    desc: "Cross-platform mobile apps for iOS and Android—focused on intuitive UX, smooth performance, and maintainable architecture.", color: "#06b6d4" },
  { icon: Layout,    title: "UI/UX Design",              desc: "User-centered UI/UX design with responsive design systems, prototypes, and conversion-ready interfaces.", color: "#06b6d4" },
  { icon: Brain,     title: "AI Solutions",             desc: "Practical AI implementations such as intelligent automation, AI-assisted workflows, and integrations that support your business goals.", color: "#a855f7" },
  { icon: Cloud,     title: "Cloud Solutions",          desc: "Cloud architecture, deployment, and migration support—helping you run applications efficiently and securely.", color: "#0ea5e9" },
  { icon: Package,   title: "ERP Systems",              desc: "ERP solutions tailored for real operations—supporting workflow automation, reporting, and centralized management.", color: "#ec4899" },
  { icon: Users,     title: "E-Commerce Solutions",    desc: "E-commerce experiences with reliable storefronts, smooth checkout flows, and scalable back-end integrations.", color: "#f97316" },
  { icon: Zap,       title: "Digital Transformation",   desc: "Process improvement and modernisation to help organizations adopt better systems, clearer workflows, and smarter operations.", color: "#84cc16" },
  { icon: Shield,    title: "Quality Assurance",        desc: "Testing-first development with QA checks, bug tracking, and release readiness for dependable software.", color: "#f59e0b" },
  { icon: Database,  title: "APIs & Integrations",      desc: "APIs and system integrations to connect services, data flows, and third-party tools with minimal friction.", color: "#3b82f6" },
  { icon: Layers,    title: "IT Consulting",           desc: "Technical guidance and solution planning—from discovery to delivery—so you can make confident technology decisions.", color: "#8b5cf6" },
  { icon: GitBranch, title: "Secure Delivery",        desc: "Secure application practices, safe deployments, and stability-focused development processes.", color: "#10b981" },
  { icon: Cpu,       title: "Data & Automation",        desc: "Automation support and data-driven improvements that help teams move faster with better insights.", color: "#6366f1" },
  { icon: Server,    title: "Cloud & AI Deployment",   desc: "Deploying modern applications and AI-enabled features with maintainable infrastructure and monitoring.", color: "#14b8a6" },
  { icon: Briefcase, title: "Enterprise IT Solutions",desc: "Workflow automation, custom enterprise software, and practical modernization for growing businesses.", color: "#d946ef" },
];


import rahulImg from "./images/rahul.jpeg";
import binodImg from "./images/binod.jpeg";
import krishnaImg from "./images/krishna.jpeg";
import abinaImg from "./images/abina.jpeg";
import ranjeetImg from "./images/ranjeet.jpg";

const TEAM = [
  {
    name: "Rahul Pal",
    role: "Founder & CEO",
    image: rahulImg,
    bio: "Rahul Pal is the Founder & CEO driving NeoVertex Solution’s enterprise vision and long-term delivery strategy. He leads with a systems-thinking approach that connects software architecture, AI innovation, and product execution—ensuring solutions remain scalable, secure, and measurable from discovery through deployment. Rahul has shaped the company’s product roadmap by translating business goals into technical architecture, defining robust engineering standards, and building high-trust delivery processes. His leadership focuses on digital transformation: modernising legacy workflows, enabling data-driven decision-making, and integrating AI capabilities that deliver real operational value. Under his direction, NeoVertex Solution has grown by strengthening client partnerships, expanding delivery capabilities across web and mobile platforms, and setting clear performance and reliability benchmarks for every release.",
    skills: ["Leadership", "Software Architecture", "AI Innovation", "Product Strategy", "Digital Transformation"],
  },
  {
    name: "Binod Sharma",
    role: "Co-Founder & CTO",
    image: binodImg,
    bio: "Binod Sharma is Co-Founder & CTO, responsible for NeoVertex Solution’s technical direction across cloud architecture, backend systems, and engineering quality. He leads enterprise-grade software engineering practices spanning system design, scalable APIs, resilient backend workflows, and secure deployment pipelines. Binod brings a pragmatic DevOps mindset—standardising CI/CD, improving observability, and optimising infrastructure for reliability and cost-effectiveness. His cloud and backend leadership helps teams deliver faster while maintaining strong maintainability, security, and performance fundamentals. From API design to infrastructure automation, Binod continuously drives architectural improvements that support business growth, enable smoother scaling, and reduce operational risk—helping clients modernise their systems with confidence.",
    skills: ["Software Engineering", "Cloud Architecture", "Backend Systems", "DevOps", "Technical Leadership"],
  },
  {
    name: "Krishna Bhandari",
    role: "Engineering Manager & Backend Developer",
    image: krishnaImg,
    bio: "Krishna Bhandari leads backend architecture and delivery, combining hands-on engineering with engineering management to build secure, high-performance enterprise systems. He focuses on designing reliable API layers using ASP.NET Core and C#, implementing RESTful services, and developing authentication systems with JWT to support secure access patterns. Krishna drives database optimisation through Entity Framework Core and SQL Server tuning—improving query efficiency, data integrity, and overall backend responsiveness. He also champions maintainable backend architecture: clean module boundaries, dependable integration patterns, and pragmatic performance improvements that reduce latency and improve throughput. As an engineering manager, Krishna supports teams with engineering standards, code quality practices, and delivery planning—aligning architecture decisions with product strategy and operational requirements.",
    skills: ["ASP.NET Core", "C#", "Entity Framework Core", "SQL Server", "REST API", "JWT Authentication", "Azure"],
  },
  {
    name: "Abina Bhusal",
    role: "Frontend Developer",
    image: abinaImg,
    bio: "Abina Bhusal is a Frontend Developer shaping responsive, accessible user experiences with modern React-based engineering practices. She builds UI architecture using React, Next.js, and TypeScript, with careful attention to component design, performance optimisation, and maintainability. Abina translates product intent into interactive interfaces by leveraging Tailwind CSS for scalable styling systems and Framer Motion for polished, purposeful animations. She focuses on performance-first frontend development—optimising render paths, ensuring smooth transitions, and improving usability across device sizes. Her work also prioritises accessibility and UX clarity, helping teams deliver interfaces that are not only visually compelling but also inclusive, fast, and reliable in real-world usage.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    name: "Ranjeet Khatteri",
    role: "Flutter Developer",
    image: ranjeetImg,
    bio: "Ranjeet Khatteri is a Flutter Developer specialising in cross-platform mobile application development for iOS and Android. He builds feature-rich mobile experiences with Flutter and Dart, implementing responsive UI components and smooth interactions that feel native across devices. Ranjeet integrates Firebase services to support scalable backend features such as authentication and real-time data workflows, and he connects mobile clients to enterprise services using secure REST API patterns. His engineering approach emphasises mobile performance optimisation—reducing load times, improving responsiveness, and refining UI implementation details. By combining strong product understanding with practical mobile engineering, Ranjeet helps teams deliver dependable mobile products that scale with user demand.",
    skills: ["Flutter", "Dart", "Firebase", "REST API"],
  },
];



const PORTFOLIO = [
  {
    title: "Business Management System",
    category: "Business Software",
    color: "#7c3aed",
    metric: "Streamlined operations",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&h=440&fit=crop&auto=format",
    desc: "A scalable business management platform with automated workflows, role-based access, and reporting for everyday operations.",
    tags: ["React", "Node.js", "PostgreSQL", "API Integration"],
  },
  {
    title: "E-Commerce Platform",
    category: "E-Commerce Solutions",
    color: "#06b6d4",
    metric: "Faster checkout flow",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=700&h=440&fit=crop&auto=format",
    desc: "A modern e-commerce experience with secure payment flows, product management, and customer-friendly browsing and checkout.",
    tags: ["Next.js", "Node.js", "Cloud Deployment", "Secure APIs"],
  },
  {
    title: "Hospital Management System",
    category: "Healthcare Software",
    color: "#4f46e5",
    metric: "Better appointment tracking",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&h=440&fit=crop&auto=format",
    desc: "A hospital management system for scheduling, patient records, and operational dashboards designed to keep teams organised.",
    tags: ["React", "Database Modeling", "Role Permissions", "Reporting"],
  },
  {
    title: "School Management System",
    category: "Education Management",
    color: "#10b981",
    metric: "Smarter student workflows",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&h=440&fit=crop&auto=format",
    desc: "An end-to-end school management solution for admissions, attendance, grading support, and teacher-student communication.",
    tags: ["Web Apps", "Secure Login", "Automations", "Analytics"],
  },
  {
    title: "Inventory & Restaurant Management",
    category: "Operations & Retail",
    color: "#f59e0b",
    metric: "Clear stock control",
    image: "https://images.unsplash.com/photo-1555421689-d68471e189f2?w=700&h=440&fit=crop&auto=format",
    desc: "Inventory and restaurant management built to handle menus, purchase tracking, stock alerts, and operational reporting.",
    tags: ["Inventory Module", "Dashboards", "Secure APIs", "Automation"],
  },
  {
    title: "ERP Dashboard & ERP Dashboard",
    category: "ERP Systems",
    color: "#ec4899",
    metric: "Operational visibility",
    image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=700&h=440&fit=crop&auto=format",
    desc: "An ERP dashboard for unified reporting—bringing key business metrics, workflows, and approvals into one place.",
    tags: ["ERP Modules", "Role-Based Access", "Reporting", "Integrations"],
  },
];


const TECHS = [
  { cat: "Frontend",      color: "#7c3aed", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Angular", "Svelte"] },
  { cat: "Backend",       color: "#4f46e5", items: ["Node.js", "ASP.NET Core", "FastAPI", "Django", "Go", "Rust", "GraphQL"] },
  { cat: "Databases",     color: "#06b6d4", items: ["PostgreSQL", "MongoDB", "Firebase", "Supabase", "Redis", "Elasticsearch", "DynamoDB"] },
  { cat: "Cloud & DevOps",color: "#10b981", items: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "ArgoCD"] },
  { cat: "AI & ML",       color: "#a855f7", items: ["OpenAI GPT-4", "Claude", "Gemini", "TensorFlow", "PyTorch", "LangChain", "Hugging Face"] },
];

const TESTIMONIALS = [
  {
    name: "Confidential Client",
    role: "Operations Lead, Business Management",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format",
    text: "NeoVertex Solution helped us map our processes and deliver a software system our team can actually use day-to-day. Communication was clear and the final handover was smooth.",
    rating: 5,
  },
  {
    name: "Confidential Client",
    role: "Product Manager, E-Commerce",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format",
    text: "Our e-commerce project was delivered with strong attention to quality. The team handled changes responsibly and ensured the platform was stable at launch.",
    rating: 5,
  },
  {
    name: "Confidential Client",
    role: "IT Coordinator, ERP & Reporting",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&auto=format",
    text: "From discovery to delivery, NeoVertex Solution stayed focused on outcomes. We received practical documentation and a system that improves visibility across the organization.",
    rating: 5,
  },
];


const BLOG = [
  {
    title: "Building Production-Ready AI Agents with Claude and LangChain",
    category: "AI & ML", date: "Jan 8, 2025", read: "8 min",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=640&h=380&fit=crop&auto=format",
    excerpt: "A deep dive into architecting autonomous AI agents that handle complex multi-step tasks reliably at production scale.",
  },
  {
    title: "Microservices at Scale: Lessons from 150+ Production Deployments",
    category: "Architecture", date: "Jan 2, 2025", read: "12 min",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=640&h=380&fit=crop&auto=format",
    excerpt: "Key architectural patterns and anti-patterns from deploying microservices across diverse enterprise environments.",
  },
  {
    title: "The Future of Enterprise SaaS: Composability and AI-Native Design",
    category: "SaaS", date: "Dec 28, 2024", read: "6 min",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=640&h=380&fit=crop&auto=format",
    excerpt: "How AI-native architectures are fundamentally reshaping enterprise SaaS product design and delivery models.",
  },
];

const FAQS = [
  { q: "What is your typical project timeline?", a: "Timelines vary by scope. Many web and mobile builds take a few months, while larger ERP and enterprise systems may take longer. We share a clear roadmap with milestones during the initial consultation." },
  { q: "Do you offer post-launch support and maintenance?", a: "Yes. We can provide ongoing support and maintenance, including bug fixes, performance checks, security updates, and improvements based on your feedback." },
  { q: "How do you handle intellectual property and code ownership?", a: "We align on ownership upfront in our agreement. You’ll have clear rights and documentation for all delivered work, and we can sign NDAs before any engagement." },
  { q: "What industries do you specialise in?", a: "We support a wide range of industries, including business management, healthcare, education, retail and e-commerce, logistics, and enterprise operations. If you have a goal, we can help define the right solution." },
  { q: "Can you integrate modern solutions like AI or cloud into existing systems?", a: "Absolutely. We can integrate AI features, cloud services, and automation through APIs and incremental modernization—minimizing disruption to your existing operations." },
  { q: "What is your pricing model?", a: "We offer flexible options such as fixed-price for well-defined scopes, agile delivery for evolving requirements, or dedicated team engagement when you need continuous development. Pricing is transparent with clear deliverables." },
  { q: "Do you work with startups or only enterprises?", a: "We work with startups and growing businesses as well as established organizations. Our approach is tailored to your budget, timeline, and project goals." },
];


const PRICING = [
  {
    name: "Starter", price: "2,999", period: "/month",
    desc: "Perfect for startups and growing teams",
    features: ["Up to 5 team members", "3 active projects", "Web & mobile development", "Basic AI integration", "Email support", "Monthly reporting", "Cloud deployment"],
    cta: "Get Started", popular: false,
  },
  {
    name: "Growth", price: "7,499", period: "/month",
    desc: "Designed for scaling companies",
    features: ["Unlimited team access", "10 active projects", "Full-stack development", "Advanced AI & ML", "Priority 24/7 support", "Weekly reporting", "DevOps & CI/CD", "Security audits", "Dedicated Project Manager"],
    cta: "Start Growing", popular: true,
  },
  {
    name: "Enterprise", price: "Custom", period: "",
    desc: "For large-scale enterprise needs",
    features: ["Unlimited everything", "White-label options", "On-premise deployment", "Custom AI model training", "Dedicated team + SLA", "SOC2 / ISO compliance", "IP ownership transfer", "Executive reporting", "24/7 priority hotline"],
    cta: "Contact Sales", popular: false,
  },
];

const REV_DATA = [
  { m: "Jan", rev: 45, exp: 28, profit: 17 }, { m: "Feb", rev: 52, exp: 31, profit: 21 },
  { m: "Mar", rev: 48, exp: 29, profit: 19 }, { m: "Apr", rev: 61, exp: 34, profit: 27 },
  { m: "May", rev: 55, exp: 32, profit: 23 }, { m: "Jun", rev: 67, exp: 38, profit: 29 },
  { m: "Jul", rev: 72, exp: 40, profit: 32 }, { m: "Aug", rev: 68, exp: 37, profit: 31 },
  { m: "Sep", rev: 79, exp: 43, profit: 36 }, { m: "Oct", rev: 85, exp: 47, profit: 38 },
  { m: "Nov", rev: 91, exp: 49, profit: 42 }, { m: "Dec", rev: 98, exp: 53, profit: 45 },
];

const PIE_DATA = [
  { name: "Web Dev", value: 35, color: "#7c3aed" },
  { name: "AI/ML",  value: 25, color: "#a855f7" },
  { name: "Mobile", value: 20, color: "#06b6d4" },
  { name: "Cloud",  value: 15, color: "#10b981" },
  { name: "Other",  value: 5,  color: "#f59e0b" },
];

const ADM_PROJECTS = [
  { id: 1, name: "NeuroCommerce AI",   client: "RetailTech Corp",    status: "In Progress", deadline: "Mar 15, 2025", value: "$45,000",  team: 4 },
  { id: 2, name: "HealthSync v2.0",    client: "MedCare Solutions",  status: "Completed",   deadline: "Jan 30, 2025", value: "$78,000",  team: 6 },
  { id: 3, name: "FinTech Dashboard",  client: "Alpha Capital",      status: "Review",      deadline: "Feb 28, 2025", value: "$92,000",  team: 5 },
  { id: 4, name: "SmartCity IoT",      client: "Metro Authority",    status: "In Progress", deadline: "Apr 20, 2025", value: "$135,000", team: 8 },
  { id: 5, name: "EduLearn Mobile",    client: "EdTech Ventures",    status: "Planning",    deadline: "May 10, 2025", value: "$53,000",  team: 3 },
  { id: 6, name: "LogiChain ERP",      client: "FreightMaster Ltd",  status: "Completed",   deadline: "Dec 20, 2024", value: "$127,000", team: 7 },
];

const ADM_USERS = [
  { id: 1, name: "Rahul Pal",        email: "rahul@neovertex.io",   role: "Super Admin", status: "Active",   joined: "Jan 2020" },
  { id: 2, name: "Binod Sharma",     email: "binod@neovertex.io",   role: "Admin",       status: "Active",   joined: "Mar 2020" },
  { id: 3, name: "Krishna Bhandari", email: "krishna@neovertex.io", role: "Developer",   status: "Active",   joined: "Jun 2021" },
  { id: 4, name: "Abina Bhusal",     email: "abina@neovertex.io",   role: "Designer",    status: "Active",   joined: "Aug 2021" },
  { id: 5, name: "Ranjeet Khatteri", email: "ranjeet@neovertex.io", role: "AI Engineer", status: "Active",   joined: "Nov 2021" },
  { id: 6, name: "Sarah Johnson",    email: "sarah@client.com",     role: "Client",      status: "Active",   joined: "Feb 2024" },
];

const CAREERS = [
  { title: "Senior Full-Stack Engineer", dept: "Engineering",    loc: "Remote / Kathmandu", type: "Full-time", posted: "2 days ago" },
  { title: "AI / ML Engineer",           dept: "AI Research",    loc: "Remote",              type: "Full-time", posted: "5 days ago" },
  { title: "DevOps Engineer",            dept: "Infrastructure", loc: "Remote / Hybrid",     type: "Full-time", posted: "1 week ago" },
  { title: "UI / UX Designer",           dept: "Design",         loc: "Kathmandu",           type: "Full-time", posted: "1 week ago" },
  { title: "Product Manager",            dept: "Product",        loc: "Remote",              type: "Full-time", posted: "2 weeks ago" },
  { title: "Cybersecurity Analyst",      dept: "Security",       loc: "Remote / Kathmandu",  type: "Full-time", posted: "2 weeks ago" },
];

// ─── SMALL COMPONENTS ─────────────────────────────────────────────────────────
function Badge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 gcb" style={{ border: "1px solid rgba(124,58,237,.3)" }}>
      <span className="w-1.5 h-1.5 rounded-full bg-violet-400 apg" style={{ display: "inline-block" }} />
      <span className="text-xs font-semibold tracking-widest uppercase text-violet-300">{children}</span>
    </div>
  );
}

function PrimaryBtn({ children, onClick, cls = "" }: { children: React.ReactNode; onClick?: () => void; cls?: string }) {
  return (
    <button onClick={onClick} className={`gbtn px-6 py-3 rounded-xl text-white font-semibold flex items-center gap-2 cursor-pointer ${cls}`}>
      {children}
    </button>
  );
}

function GhostBtn({ children, onClick, cls = "" }: { children: React.ReactNode; onClick?: () => void; cls?: string }) {
  return (
    <button onClick={onClick} className={`gc px-6 py-3 rounded-xl text-white font-medium flex items-center gap-2 cursor-pointer transition-all hover:bg-white/10 ${cls}`}>
      {children}
    </button>
  );
}

function StatusPill({ s }: { s: string }) {
  const map: Record<string, string> = {
    "In Progress": "bg-blue-500/15 text-blue-300 border-blue-500/30",
    "Completed":   "bg-green-500/15 text-green-300 border-green-500/30",
    "Review":      "bg-yellow-500/15 text-yellow-300 border-yellow-500/30",
    "Planning":    "bg-purple-500/15 text-purple-300 border-purple-500/30",
    "Active":      "bg-green-500/15 text-green-300 border-green-500/30",
  };
  return <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${map[s] || "bg-slate-500/15 text-slate-300"}`}>{s}</span>;
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
function Nav({ page, go, dark, toggleDark, open, setOpen }: {
  page: string; go: (p: string) => void; dark: boolean; toggleDark: () => void;
  open: boolean; setOpen: (v: boolean) => void;
}) {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = [
    { l: "Home", p: "/" }, { l: "About", p: "/about" }, { l: "Services", p: "/services" },
    { l: "Portfolio", p: "/portfolio" }, { l: "Technologies", p: "/tech" },
    { l: "Pricing", p: "/pricing" }, { l: "Team", p: "/team" },
    { l: "Blog", p: "/blog" }, { l: "Contact", p: "/contact" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300" style={{
        background: scrolled ? "rgba(6,6,20,.88)" : "transparent",
        backdropFilter: scrolled ? "blur(22px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,.06)" : "none",
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <button onClick={() => navigate("/")} className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)" }}>
              <div className="w-3 h-3 border-2 border-white rounded-sm" style={{ transform: "rotate(45deg)" }} />
            </div>
            <span className="text-white font-bold text-[17px] display">Neo<span className="gt">Vertex</span></span>
          </button>

          <nav className="hidden lg:flex items-center gap-0.5">
            {links.map(({ l, p }) => (
              <button key={p} onClick={() => navigate(p)} className={`px-3 py-2 rounded-lg text-sm transition-all cursor-pointer ${page === p ? "text-violet-400 bg-violet-500/10" : "text-slate-400 hover:text-white hover:bg-white/05"}`}>{l}</button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button onClick={toggleDark} className="w-9 h-9 rounded-lg gc flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer">
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button onClick={() => navigate("/contact")} className="hidden sm:flex gbtn px-4 py-2 rounded-lg text-white text-sm font-semibold cursor-pointer">Get Started</button>
            <button onClick={() => setOpen(!open)} className="lg:hidden w-9 h-9 gc rounded-lg flex items-center justify-center text-slate-400 cursor-pointer">
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 pt-16" style={{ background: "rgba(6,6,20,.98)", backdropFilter: "blur(24px)" }}>
          <div className="flex flex-col p-5 gap-1.5">
            {links.map(({ l, p }) => (
              <button key={p} onClick={() => navigate(p)} className={`px-4 py-3.5 rounded-xl text-left text-base transition-all cursor-pointer ${page === p ? "text-violet-400 bg-violet-500/12" : "text-slate-300 hover:text-white hover:bg-white/05"}`}>{l}</button>
            ))}
            <div className="h-px bg-white/08 my-3" />
            <button onClick={() => navigate("/admin/login")} className="px-4 py-3 rounded-xl text-left text-slate-300 gc flex items-center gap-2 cursor-pointer"><Settings className="w-4 h-4" /> Admin CMS</button>

            <button onClick={() => navigate("/contact")} className="gbtn px-4 py-3.5 rounded-xl text-white font-semibold text-center justify-center cursor-pointer flex items-center gap-2 mt-1">Get Started <ArrowRight className="w-4 h-4" /></button>
          </div>
        </div>
      )}
    </>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({ go }: { go: (p: string) => void }) {
  return (
    <footer style={{ background: "#030312", borderTop: "1px solid rgba(255,255,255,.06)" }}>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)" }}>
                <div className="w-3 h-3 border-2 border-white rounded-sm" style={{ transform: "rotate(45deg)" }} />
              </div>
              <span className="text-white font-bold text-[17px] display">Neo<span className="gt">Vertex</span> Solution</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">NeoVertex Solution provides custom software, web & mobile development, UI/UX design, cloud & AI solutions, ERP, e-commerce, and digital transformation from Butwal, Bhairahawa, Nepal.</p>
            <div className="flex gap-2.5">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 gc rounded-xl flex items-center justify-center text-slate-500 hover:text-violet-400 transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Services</h4>
            <ul className="space-y-2">
              {["Custom Software Development", "Web Development", "Mobile App Development", "UI/UX Design", "Cloud Solutions", "AI Solutions"].map(s => (
                <li key={s}><button onClick={() => go("/services")} className="text-slate-500 hover:text-violet-400 text-sm transition-colors cursor-pointer text-left">{s}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2">
              {[["About Us","/about"],["Services","/services"],["Portfolio","/portfolio"],["Our Team","/team"],["Careers","/careers"],["Contact","/contact"]].map(([l,p]) => (
                <li key={p}><button onClick={() => go(p)} className="text-slate-500 hover:text-violet-400 text-sm transition-colors cursor-pointer text-left">{l}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Contact</h4>
            <div className="space-y-3">
              {[{ Icon: Mail, v: "neovertexsolutions@gmail.com" }, { Icon: Phone, v: "+977 9840043001, +977 9762327835 " }, { Icon: MapPin, v: "Butwal, Bhairahawa, Nepal" }].map(({ Icon, v }, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <Icon className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                  <span className="text-slate-500 text-sm" style={{ whiteSpace: "pre-line" }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,.05)" }}>
            <p className="text-slate-600 text-sm">© 2026 NeoVertex Solution. All rights reserved.</p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(t => (
              <a key={t} href="#" className="text-slate-600 hover:text-slate-400 text-xs transition-colors">{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage({ go }: { go: (p: string) => void }) {
  const [faq, setFaq] = useState<number | null>(null);

  return (
    <div style={{ background: "#060614", color: "#f0f0ff" }}>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute aa1" style={{ width: 750, height: 750, top: "-15%", left: "-8%", background: "radial-gradient(circle,rgba(124,58,237,.38) 0%,transparent 70%)", filter: "blur(70px)" }} />
          <div className="absolute aa2" style={{ width: 600, height: 600, top: "5%", right: "-5%", background: "radial-gradient(circle,rgba(79,70,229,.3) 0%,transparent 70%)", filter: "blur(65px)" }} />
          <div className="absolute aa3" style={{ width: 500, height: 500, bottom: "-8%", left: "35%", background: "radial-gradient(circle,rgba(6,182,212,.22) 0%,transparent 70%)", filter: "blur(60px)" }} />
        </div>
        <div className="absolute inset-0 grid-bg" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-32 w-full">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Left */}
            <div>
              <Badge>AI-Powered Software Development</Badge>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.08] mb-6">
                <span className="gt">Engineering</span><br />
                <span className="text-white">Intelligent Digital</span><br />
                <span style={{ color: "#8b8ba7" }}>Experiences</span><br />
                <span className="text-white text-3xl sm:text-4xl xl:text-[2.6rem]">For The Future</span>
              </h1>
              <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
                We build cutting-edge software, AI systems, and digital products that help forward-thinking companies scale faster, innovate smarter, and lead their industries.
              </p>
              <div className="flex flex-wrap gap-4 mb-12">
                <PrimaryBtn onClick={() => go("contact")} cls="text-base px-8 py-4 rounded-2xl">
                  Start Building <ArrowRight className="w-5 h-5" />
                </PrimaryBtn>
                <GhostBtn onClick={() => go("portfolio")} cls="text-base px-8 py-4 rounded-2xl">
                  <Play className="w-4 h-4 text-violet-400" /> See Our Work
                </GhostBtn>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {[["150+","Projects"],["50+","Clients"],["5+","Years"],["98%","Satisfaction"]].map(([v,l]) => (
                  <div key={l} className="text-center gc rounded-2xl py-3">
                    <div className="text-2xl sm:text-3xl font-bold gt display">{v}</div>
                    <div className="text-xs mt-1" style={{ color: "#6b6b8a" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Live Developer Workspace */}
            <div className="hidden lg:flex justify-center items-center">
              <div style={{ width: 640, transform: "translateY(6px)" }}>
                <LiveDeveloperWorkspace />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-widest uppercase" style={{ color: "#3b3b5a" }}>Scroll</span>
          <div className="w-5 h-8 rounded-full flex items-start justify-center p-1.5" style={{ border: "1px solid rgba(255,255,255,.12)" }}>
            <div className="w-1 h-2 rounded-full af" style={{ background: "#7c3aed" }} />
          </div>
        </div>
      </section>

      {/* TICKER */}
      <section className="py-10 overflow-hidden" style={{ borderTop: "1px solid rgba(255,255,255,.04)", borderBottom: "1px solid rgba(255,255,255,.04)", background: "rgba(255,255,255,.01)" }}>
        <p className="text-center text-[10px] uppercase tracking-widest mb-5" style={{ color: "#3b3b5a" }}>Trusted by innovative companies worldwide</p>
        <div className="relative overflow-hidden">
          <div className="flex gap-16 amrq whitespace-nowrap">
            {[...Array(2)].flatMap(() => ["RetailTech Corp", "MedCare Solutions", "Alpha Capital", "Metro Authority", "EdTech Ventures", "FreightMaster Ltd", "DataFlow Systems", "TechVenture Inc", "Finova Group", "CloudNative Co"]).map((c, i) => (
              <span key={i} className="text-slate-600 font-semibold text-sm shrink-0 display">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <Badge>What We Do</Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">End-to-End <span className="gt">Digital Services</span></h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">From strategy to deployment — comprehensive technology solutions that drive real business outcomes.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICES.map((s, i) => (
              <div key={i} className="gc rounded-2xl p-5 hc beam-wrap cursor-default" style={{ "--bd": `${i * 0.25}s` } as React.CSSProperties}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform hover:scale-110" style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}>
                  <s.icon className="w-5 h-5" style={{ color: s.color }} />
                </div>
                <h3 className="text-white font-semibold text-sm mb-2">{s.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "#6b6b8a" }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <PrimaryBtn onClick={() => go("services")} cls="mx-auto px-8 py-3 rounded-xl">Explore All Services <ArrowRight className="w-4 h-4" /></PrimaryBtn>
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="py-24" style={{ background: "linear-gradient(180deg,#060614,#090920)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <Badge>Our Stack</Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Technology <span className="gt">Excellence</span></h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">The most advanced AI models and developer tooling, assembled into high-performance delivery stacks.</p>
          </div>
          <div className="space-y-6">
            {TECHS.map((t, i) => (
              <div key={i} className="flex items-start gap-6">
                <div className="shrink-0 w-28 text-right pt-1">
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: t.color }}>{t.cat}</span>
                </div>
                <div className="h-px flex-1 mt-3" style={{ background: `linear-gradient(90deg,${t.color}60,transparent)` }} />
                <div className="flex flex-wrap gap-2">
                  {t.items.map(item => (
                    <span key={item} className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 transition-all cursor-default hover:border-violet-500/30" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ECOSYSTEM */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 dot-bg" style={{ opacity: .5 }} />
        <div className="absolute" style={{ top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 700, background: "radial-gradient(circle,rgba(124,58,237,.07) 0%,transparent 70%)", pointerEvents: "none" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <Badge>Digital Ecosystem</Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">A Complete <span className="gt">Technology Universe</span></h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">From AI dashboards to IoT hubs — interconnected digital ecosystems that power modern enterprises.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Brain,     title: "AI Dashboard",    desc: "Intelligent insights & predictions",  color: "#7c3aed", kpi: "1.2M events/day" },
              { icon: Users,     title: "CRM System",      desc: "Customer lifecycle management",      color: "#06b6d4", kpi: "98% retention" },
              { icon: BarChart3, title: "Analytics Suite", desc: "Real-time business intelligence",    color: "#4f46e5", kpi: "50+ report types" },
              { icon: Cloud,     title: "Cloud Platform",  desc: "Scalable global infrastructure",    color: "#0ea5e9", kpi: "99.99% uptime" },
              { icon: Terminal,  title: "Code Editor",     desc: "AI-powered dev environment",        color: "#10b981", kpi: "40% faster builds" },
              { icon: Smartphone,title: "Mobile Apps",     desc: "Cross-platform native UX",          color: "#f59e0b", kpi: "4.9★ avg rating" },
              { icon: Server,    title: "API Gateway",     desc: "Unified microservices layer",       color: "#ec4899", kpi: "10K req/sec" },
              { icon: Cpu,       title: "IoT Hub",         desc: "Connected device management",      color: "#14b8a6", kpi: "500K devices" },
            ].map((p, i) => (
              <div
                key={i}
                className="gc rounded-2xl p-5 cursor-default"
                style={{ transition: "all .3s ease" }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-6px)"; el.style.borderColor = `${p.color}45`; el.style.boxShadow = `0 20px 60px ${p.color}14`; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(0)"; el.style.borderColor = "rgba(255,255,255,.08)"; el.style.boxShadow = "none"; }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: `${p.color}14`, border: `1px solid ${p.color}28` }}>
                  <p.icon className="w-5 h-5" style={{ color: p.color }} />
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{p.title}</h3>
                <p className="text-xs mb-3" style={{ color: "#6b6b8a" }}>{p.desc}</p>
                <div className="text-xs font-semibold mono" style={{ color: p.color }}>{p.kpi}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="py-24" style={{ background: "linear-gradient(180deg,#060614,#090920)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <div>
              <Badge>Our Work</Badge>
              <h2 className="text-4xl sm:text-5xl font-bold text-white">Featured <span className="gt">Projects</span></h2>
            </div>
            <GhostBtn onClick={() => go("portfolio")} cls="text-sm py-2.5">View All <ArrowRight className="w-4 h-4" /></GhostBtn>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PORTFOLIO.map((p, i) => (
              <div key={i} className="gc rounded-2xl overflow-hidden group cursor-pointer" style={{ transition: "all .35s ease" }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-6px)"; el.style.boxShadow = `0 24px 64px ${p.color}16`; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(0)"; el.style.boxShadow = "none"; }}
              >
                <div className="relative overflow-hidden h-48" style={{ background: "#0d0d22" }}>
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${p.color}50, transparent)` }} />
                  <div className="absolute top-3 left-3">
                    <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: `${p.color}22`, color: p.color, border: `1px solid ${p.color}45` }}>{p.category}</span>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <span className="text-xs px-2.5 py-1 rounded-full font-semibold text-white mono" style={{ background: "rgba(0,0,0,.65)" }}>{p.metric}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-white font-semibold mb-2">{p.title}</h3>
                  <p className="text-sm leading-relaxed mb-4 clip2" style={{ color: "#8b8ba7" }}>{p.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map(t => <span key={t} className="text-xs px-2 py-1 rounded-lg" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)", color: "#8b8ba7" }}>{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <Badge>The People</Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Meet The <span className="gt">Visionaries</span></h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">World-class engineers, designers, and AI researchers united by a passion for extraordinary digital experiences.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {TEAM.map((m, i) => (
              <div key={i} className="gc rounded-2xl p-5 text-center hc cursor-default">
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden" style={{ border: "2px solid rgba(124,58,237,.35)" }}>
                    <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-400" style={{ border: "2px solid #0c0c20" }} />
                </div>
                <h3 className="text-white font-semibold text-sm mb-0.5">{m.name}</h3>
                <p className="text-violet-400 text-xs mb-3">{m.role}</p>
                <p className="text-xs leading-relaxed mb-4 clip2" style={{ color: "#6b6b8a" }}>{m.bio}</p>
                <div className="flex justify-center gap-1.5">
                  {[Linkedin, Twitter, Github].map((Icon, j) => (
                    <a key={j} href="#" className="w-7 h-7 gc rounded-lg flex items-center justify-center transition-colors hover:text-violet-400" style={{ color: "#4b4b6a" }}>
                      <Icon className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-24" style={{ background: "linear-gradient(180deg,#060614,#090920)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <Badge>Pricing</Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Transparent <span className="gt">Pricing Plans</span></h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">No hidden costs. No surprises. Choose the plan that matches your ambitions.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {PRICING.map((plan, i) => (
              <div key={i} className="relative rounded-2xl p-6" style={{
                background: plan.popular ? "linear-gradient(135deg,rgba(124,58,237,.14),rgba(79,70,229,.09))" : "rgba(10,10,30,.55)",
                border: plan.popular ? "1px solid rgba(124,58,237,.45)" : "1px solid rgba(255,255,255,.08)",
                boxShadow: plan.popular ? "0 0 70px rgba(124,58,237,.14)" : "none",
              }}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="gbtn px-4 py-1 rounded-full text-xs font-bold text-white">Most Popular</span>
                  </div>
                )}
                <h3 className="text-white font-bold text-xl mb-1 display">{plan.name}</h3>
                <p className="text-sm mb-5" style={{ color: "#6b6b8a" }}>{plan.desc}</p>
                <div className="flex items-baseline gap-1 mb-6">
                  {plan.price !== "Custom" ? (
                    <>
                      <span className="text-slate-400 text-base">$</span>
                      <span className="text-4xl font-bold text-white display">{plan.price}</span>
                      <span className="text-slate-400 text-sm">{plan.period}</span>
                    </>
                  ) : <span className="text-4xl font-bold gt display">Custom</span>}
                </div>
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                      <span className="text-slate-300 text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={() => go("contact")} className={`w-full py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer ${plan.popular ? "gbtn text-white" : "gc text-white hover:bg-white/10"}`}>{plan.cta}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <Badge>Client Love</Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">What Our <span className="gt">Clients Say</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="gc rounded-2xl p-6 hc cursor-default">
                <div className="flex gap-1 mb-4">
                  {Array(t.rating).fill(0).map((_, j) => <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "#c4c4d0" }}>"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.image} alt={t.name} className="w-10 h-10 rounded-xl object-cover" style={{ border: "1px solid rgba(124,58,237,.3)" }} />
                  <div>
                    <div className="text-white text-sm font-semibold">{t.name}</div>
                    <div className="text-xs" style={{ color: "#6b6b8a" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="py-24" style={{ background: "linear-gradient(180deg,#060614,#090920)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <div>
              <Badge>Insights</Badge>
              <h2 className="text-4xl sm:text-5xl font-bold text-white">Latest <span className="gt">Articles</span></h2>
            </div>
            <GhostBtn onClick={() => go("blog")} cls="text-sm py-2.5">All Articles <ArrowRight className="w-4 h-4" /></GhostBtn>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {BLOG.map((b, i) => (
              <div key={i} className="gc rounded-2xl overflow-hidden group cursor-pointer hc">
                <div className="h-44 overflow-hidden" style={{ background: "#0d0d22" }}>
                  <img src={b.image} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: "rgba(124,58,237,.15)", color: "#c4b5fd", border: "1px solid rgba(124,58,237,.25)" }}>{b.category}</span>
                    <span className="text-xs" style={{ color: "#4b4b6a" }}>{b.read}</span>
                  </div>
                  <h3 className="text-white font-semibold text-sm leading-snug mb-2">{b.title}</h3>
                  <p className="text-xs leading-relaxed mb-4 clip2" style={{ color: "#6b6b8a" }}>{b.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs" style={{ color: "#4b4b6a" }}>{b.date}</span>
                    <ArrowRight className="w-4 h-4 text-violet-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <Badge>FAQ</Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Common <span className="gt">Questions</span></h2>
          </div>
          <div className="space-y-2.5">
            {FAQS.map((f, i) => (
              <div key={i} className="gc rounded-2xl overflow-hidden" style={{ transition: "border-color .2s" }}>
                <button className="w-full flex items-center justify-between p-5 text-left cursor-pointer" onClick={() => setFaq(faq === i ? null : i)}>
                  <span className="text-white font-medium text-sm pr-4">{f.q}</span>
                  <div className="shrink-0 w-6 h-6 rounded-lg gcb flex items-center justify-center" style={{ border: "1px solid rgba(124,58,237,.3)" }}>
                    {faq === i ? <Minus className="w-3 h-3 text-violet-400" /> : <Plus className="w-3 h-3 text-violet-400" />}
                  </div>
                </button>
                {faq === i && <div className="px-5 pb-5"><p className="text-sm leading-relaxed" style={{ color: "#8b8ba7" }}>{f.a}</p></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BIG CTA */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,rgba(124,58,237,.14) 0%,rgba(79,70,229,.09) 50%,rgba(6,182,212,.07) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 50%,rgba(124,58,237,.1) 0%,transparent 70%)" }} />
        <div className="absolute inset-0 dot-bg" style={{ opacity: .3 }} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <Badge>Get Started Today</Badge>
          <h2 className="text-4xl sm:text-6xl font-bold text-white mb-6">Ready to Build Something <span className="gt">Extraordinary?</span></h2>
          <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">Join 50+ companies who have transformed their digital presence with NeoVertexSolution. Let's create your next breakthrough.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <PrimaryBtn onClick={() => go("contact")} cls="px-10 py-4 rounded-2xl text-base justify-center">Start Your Project <ArrowRight className="w-5 h-5" /></PrimaryBtn>
            <GhostBtn onClick={() => go("portfolio")} cls="px-10 py-4 rounded-2xl text-base justify-center">View Case Studies</GhostBtn>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Badge>Contact Us</Badge>
              <h2 className="text-4xl font-bold text-white mb-4">Let's Build the <span className="gt">Future Together</span></h2>
              <p className="text-slate-400 leading-relaxed mb-8 max-w-md">Have a project in mind or want to explore possibilities? We are always excited to discuss new challenges.</p>
              <div className="space-y-4 mb-8">
                {[{ I: Mail, l: "Email", v: "neovertexsolutions@gmail.com" }, { I: Phone, l: "Phone", v: "+977 9840043001, +977 9762327835" }, { I: MapPin, l: "Location", v: "Butwal, Bhairahawa, Nepal" }].map(({ I, l, v }, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(124,58,237,.15)", border: "1px solid rgba(124,58,237,.25)" }}>
                      <I className="w-4 h-4 text-violet-400" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest" style={{ color: "#4b4b6a" }}>{l}</div>
                      <div className="text-white text-sm font-medium">{v}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[{ I: CheckCircle, t: "Free initial consultation" }, { I: Clock, t: "24-hour response guarantee" }, { I: Shield, t: "NDA before discussions" }, { I: Award, t: "ISO 27001 compliant" }].map(({ I, t }, i) => (
                  <div key={i} className="flex items-center gap-2.5 gc rounded-xl p-3">
                    <I className="w-4 h-4 text-violet-400 shrink-0" />
                    <span className="text-slate-300 text-xs">{t}</span>
                  </div>
                ))}
              </div>
            </div>
          <div className="gc rounded-2xl p-8">
              <h3 className="text-white font-semibold text-lg mb-6 display">Send us a message</h3>
              <form onSubmit={(e) => { e.preventDefault(); alert("TODO Phase 4: wire Contact form to backend MessagesController."); }} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">First Name</label>
                    <input type="text" placeholder="John" required className="w-full px-4 py-3 rounded-xl text-white text-sm transition-all" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }} />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">Last Name</label>
                    <input type="text" placeholder="Smith" required className="w-full px-4 py-3 rounded-xl text-white text-sm transition-all" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }} />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">Email</label>
                  <input type="email" placeholder="john@company.com" required className="w-full px-4 py-3 rounded-xl text-white text-sm transition-all" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }} />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">Company</label>
                  <input type="text" placeholder="Acme Corporation" className="w-full px-4 py-3 rounded-xl text-white text-sm transition-all" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }} />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">Service</label>
                  <select className="w-full px-4 py-3 rounded-xl text-slate-300 text-sm cursor-pointer transition-all" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }}>
                    <option value="" style={{ background: "#0d0d22" }}>Select a service...</option>
                    {["Software Development","AI & ML","Web Development","Mobile Apps","Cloud Solutions","DevOps","Other"].map(s => <option key={s} value={s} style={{ background: "#0d0d22" }}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">Message</label>
                  <textarea placeholder="Tell us about your project..." required rows={4} className="w-full px-4 py-3 rounded-xl text-white text-sm resize-none transition-all" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }} />
                </div>
                <button type="submit" className="w-full gbtn py-4 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer">Send Message <ArrowRight className="w-4 h-4" /></button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── PAGE SHELL ───────────────────────────────────────────────────────────────
function PageShell({ badge, title, titleGt, sub, children }: { badge: string; title: string; titleGt?: string; sub?: string; children: React.ReactNode }) {
  return (
    <div style={{ background: "#060614", color: "#f0f0ff", minHeight: "100vh" }}>
      <div className="relative overflow-hidden" style={{ paddingTop: 80 }}>
        <div className="absolute" style={{ top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 400, background: "radial-gradient(circle,rgba(124,58,237,.12) 0%,transparent 70%)", pointerEvents: "none" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
          <Badge>{badge}</Badge>
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4">{title}{titleGt && <><br /><span className="gt">{titleGt}</span></>}</h1>
          {sub && <p className="text-slate-400 text-lg max-w-2xl mx-auto">{sub}</p>}
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">{children}</div>
    </div>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────
function AboutPage({ go }: { go: (p: string) => void }) {
  return (
    <PageShell
      badge="About Us"
      title="Building The Future of"
      titleGt="Digital Innovation"
      sub="NeoVertex Solution is a newly established software company based in Butwal–Bhairahawa, Nepal. We help organizations turn ideas into reliable digital products."
    >
      <div className="grid lg:grid-cols-2 gap-12 mb-20">
        <div>
          <h2 className="text-3xl font-bold text-white mb-4 display">Our Story</h2>
          <p className="text-slate-400 leading-relaxed mb-4">
            Founded in 2026, NeoVertex Solution was created to deliver practical, high-quality software for growing businesses. Based in Butwal–Bhairahawa (Lumbini Province), we work closely with clients to understand their goals and build solutions that perform reliably in real-world operations.
          </p>
          <p className="text-slate-400 leading-relaxed mb-6">
            Our team focuses on custom development and modern engineering—from product planning and UI/UX design to secure delivery across web, mobile, and cloud. We specialize in custom software development, web development, mobile app development, UI/UX design, cloud solutions, AI solutions, ERP systems, e-commerce solutions, digital transformation, and IT consulting.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {[["2026","Founded"],["10+","Completed Projects"],["8+","Happy Clients"],["1","Office Location"]].map(([v, l]) => (
              <div key={l} className="gc rounded-2xl p-4">
                <div className="text-3xl font-bold gt display mb-1">{v}</div>
                <div className="text-sm" style={{ color: "#6b6b8a" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=480&fit=crop&auto=format"
            alt="NeoVertex Solution team collaboration"
            className="w-full rounded-2xl object-cover"
            style={{ height: 380 }}
          />
          <div className="absolute inset-0 rounded-2xl" style={{ background: "linear-gradient(135deg,rgba(124,58,237,.2),rgba(6,182,212,.1))" }} />
        </div>
      </div>

      <div className="mb-20">
        <h2 className="text-3xl font-bold text-white mb-8 text-center display">Vision & Mission</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: Brain,
              title: "Our Vision",
              desc: "To become a trusted technology partner delivering innovative digital solutions that help organizations grow with confidence.",
              color: "#7c3aed",
            },
            {
              icon: Crosshair,
              title: "Our Mission",
              desc: "To deliver high-quality software, ensure customer satisfaction, foster innovation, and build long-term partnerships through transparent communication and dependable results.",
              color: "#06b6d4",
            },
            {
              icon: Shield,
              title: "Why Choose Us",
              desc: "Professional development, modern technologies, quality assurance, secure applications, and on-time delivery with a customer-centric approach.",
              color: "#10b981",
            },
            {
              icon: Zap,
              title: "What We Deliver",
              desc: "Custom software development, web & mobile solutions, UI/UX design, cloud & AI services, ERP systems, e-commerce solutions, and digital transformation.",
              color: "#a855f7",
            },
          ].map((v, i) => (
            <div key={i} className="gc rounded-2xl p-6 hc cursor-default">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: `${v.color}18`, border: `1px solid ${v.color}30` }}>
                {React.isValidElement(v.icon) ? React.cloneElement(v.icon as any, { className: "w-5 h-5", style: { color: v.color } }) : null}
              </div>
              <h3 className="text-white font-semibold mb-2">{v.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#6b6b8a" }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-3xl font-bold text-white mb-8 text-center display">Company Highlights</h2>
        <div className="space-y-6 max-w-3xl mx-auto">
          {[
            { y: "2026", e: "NeoVertex Solution Launched", d: "Established in Butwal–Bhairahawa to deliver custom software and modern digital services for local and international clients." },
            { y: "2026", e: "Service Focus", d: "Started building solutions across web, mobile, UI/UX design, cloud & AI, ERP systems, and e-commerce platforms." },
            { y: "Ongoing", e: "Quality & Reliability", d: "Committed to quality assurance, secure delivery practices, and on-time execution with transparent communication." },
            { y: "Ongoing", e: "Long-Term Partnerships", d: "Working toward long-term relationships by staying responsive after delivery and supporting continuous improvement." },
          ].map((ev, i) => (
            <div key={i} className="flex gap-6">
              <div className="shrink-0 w-14 text-right">
                <span className="text-xs font-bold text-violet-400 mono">{ev.y}</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full mt-0.5" style={{ background: "#7c3aed", boxShadow: "0 0 10px rgba(124,58,237,.5)" }} />
                {i < 3 && <div className="w-px flex-1 mt-1" style={{ background: "rgba(124,58,237,.25)" }} />}
              </div>
              <div className="gc rounded-xl p-4 flex-1 mb-4">
                <h4 className="text-white font-semibold mb-1 text-sm">{ev.e}</h4>
                <p className="text-xs leading-relaxed" style={{ color: "#6b6b8a" }}>{ev.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}


// ─── SERVICES PAGE ────────────────────────────────────────────────────────────
function ServicesPage({ go }: { go: (p: string) => void }) {
  return (
    <PageShell badge="Services" title="Complete Technology" titleGt="Services Portfolio" sub="From strategy to deployment — every capability you need to build and scale exceptional digital products.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
        {SERVICES.map((s, i) => (
          <div key={i} className="gc rounded-2xl p-6 hc beam-wrap cursor-default" style={{ "--bd": `${(i % 6) * 0.2}s` } as React.CSSProperties}>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}>
                <s.icon className="w-6 h-6" style={{ color: s.color }} />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6b6b8a" }}>{s.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="gc rounded-3xl p-10 text-center">
        <h2 className="text-3xl font-bold text-white mb-4 display">Our Process</h2>
        <p className="text-slate-400 mb-10 max-w-xl mx-auto">We follow a proven 5-phase process that ensures quality, alignment, and measurable outcomes at every stage.</p>
        <div className="grid sm:grid-cols-5 gap-4">
          {["Discovery & Strategy", "Architecture Design", "Agile Development", "QA & Security", "Launch & Scale"].map((step, i) => (
            <div key={i} className="text-center">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 gbtn">
                <span className="text-white text-xs font-bold mono">0{i + 1}</span>
              </div>
              <p className="text-white text-xs font-medium">{step}</p>
              {i < 4 && <div className="hidden sm:block absolute mt-5 ml-full w-4 h-px" style={{ background: "rgba(124,58,237,.4)" }} />}
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

// ─── TECHNOLOGIES PAGE ────────────────────────────────────────────────────────
function TechPage({ go }: { go: (p: string) => void }) {
  return (
    <PageShell badge="Technologies" title="Powered by the" titleGt="World's Best Stack" sub="We leverage the most advanced developer tools, AI models, and cloud platforms to build high-performance systems.">
      <div className="space-y-10">
        {TECHS.map((t, i) => (
          <div key={i}>
            <div className="flex items-center gap-4 mb-5">
              <h2 className="text-xl font-bold display" style={{ color: t.color }}>{t.cat}</h2>
              <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg,${t.color}50,transparent)` }} />
            </div>
            <div className="grid sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {t.items.map(item => (
                <div key={item} className="gc rounded-xl p-4 text-center hc cursor-default">
                  <div className="text-sm font-semibold text-white mb-1">{item}</div>
                  <div className="w-6 h-1 rounded-full mx-auto" style={{ background: `${t.color}60` }} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

// ─── PORTFOLIO PAGE ───────────────────────────────────────────────────────────
function PortfolioPage({ go }: { go: (p: string) => void }) {
  const [filter, setFilter] = useState("All");
  const cats = ["All", "E-Commerce & AI", "Healthcare SaaS", "Financial Technology", "IoT & Infrastructure", "EdTech Mobile", "Enterprise ERP"];
  const filtered = filter === "All" ? PORTFOLIO : PORTFOLIO.filter(p => p.category === filter);

  return (
    <PageShell badge="Portfolio" title="Our Featured" titleGt="Projects & Case Studies" sub="Explore our work — from AI-powered platforms to enterprise ERP systems transforming industries worldwide.">
      <div className="flex flex-wrap gap-2 mb-10 justify-center">
        {cats.map(c => (
          <button key={c} onClick={() => setFilter(c)} className={`px-4 py-2 rounded-xl text-sm font-medium cursor-pointer transition-all ${filter === c ? "gbtn text-white" : "gc text-slate-400 hover:text-white"}`}>{c}</button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((p, i) => (
          <div key={i} className="gc rounded-2xl overflow-hidden hc cursor-pointer">
            <div className="relative h-52" style={{ background: "#0d0d22" }}>
              <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: `linear-gradient(to top,${p.color}55,transparent)` }} />
              <div className="absolute top-3 left-3">
                <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: `${p.color}25`, color: p.color, border: `1px solid ${p.color}45` }}>{p.category}</span>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-bold">{p.title}</h3>
                  <span className="text-xs font-semibold mono text-white px-2 py-1 rounded-lg" style={{ background: "rgba(0,0,0,.6)" }}>{p.metric}</span>
                </div>
              </div>
            </div>
            <div className="p-5">
              <p className="text-sm leading-relaxed mb-4" style={{ color: "#8b8ba7" }}>{p.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map(t => <span key={t} className="text-xs px-2 py-1 rounded-lg" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)", color: "#8b8ba7" }}>{t}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

// ─── CASE STUDIES ─────────────────────────────────────────────────────────────
function CaseStudiesPage({ go }: { go: (p: string) => void }) {
  return (
    <PageShell badge="Case Studies" title="Deep-Dive Into Our" titleGt="Impact Stories" sub="Detailed breakdowns of how we solved complex technical challenges and delivered measurable business outcomes.">
      <div className="space-y-8">
        {PORTFOLIO.map((p, i) => (
          <div key={i} className="gc rounded-2xl overflow-hidden">
            <div className="grid lg:grid-cols-3">
              <div className="h-56 lg:h-auto relative" style={{ background: "#0d0d22" }}>
                <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: `linear-gradient(135deg,${p.color}40,transparent)` }} />
              </div>
              <div className="lg:col-span-2 p-8">
                <span className="text-xs px-2.5 py-1 rounded-full font-medium mb-3 inline-block" style={{ background: `${p.color}20`, color: p.color, border: `1px solid ${p.color}40` }}>{p.category}</span>
                <h3 className="text-white font-bold text-xl mb-2 display">{p.title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "#8b8ba7" }}>{p.desc} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                <div className="flex items-center gap-6 mb-4">
                  <div>
                    <div className="text-xs" style={{ color: "#4b4b6a" }}>Key Outcome</div>
                    <div className="font-bold mono" style={{ color: p.color }}>{p.metric}</div>
                  </div>
                  <div>
                    <div className="text-xs" style={{ color: "#4b4b6a" }}>Stack</div>
                    <div className="text-white text-sm">{p.tags.join(", ")}</div>
                  </div>
                </div>
                <button className="gc px-4 py-2 rounded-xl text-sm text-slate-300 hover:text-white flex items-center gap-2 transition-all cursor-pointer">
                  Read Full Case Study <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

// ─── PRODUCTS ─────────────────────────────────────────────────────────────────
function ProductsPage({ go }: { go: (p: string) => void }) {
  return (
    <PageShell badge="Products" title="NeoVertex" titleGt="Software Suite" sub="Our proprietary SaaS products — battle-tested tools built by engineers for engineers and enterprise teams.">
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { name: "NeoAnalytics", tag: "Analytics Platform", color: "#7c3aed", icon: BarChart3, desc: "Real-time business intelligence with AI-powered anomaly detection, predictive forecasting, and 50+ built-in reports.", features: ["Real-time dashboards","AI anomaly detection","50+ report templates","API access","White-label"] },
          { name: "NeoAI Studio", tag: "AI Development Platform", color: "#06b6d4", icon: Brain, desc: "Build, deploy, and monitor AI agents, LLM pipelines, and ML models with our intuitive no-code/low-code studio.", features: ["Drag-and-drop agent builder","Multi-model support","RAG pipelines","Monitoring & observability","SDK"] },
          { name: "NeoDesk CRM", tag: "CRM & Sales Platform", color: "#10b981", icon: Users, desc: "Modern CRM with AI-driven lead scoring, automated follow-ups, and deep analytics to accelerate your sales pipeline.", features: ["Pipeline management","AI lead scoring","Email automation","Analytics & reporting","Integrations"] },
        ].map((prod, i) => (
          <div key={i} className="gc rounded-2xl overflow-hidden" style={{ border: `1px solid ${prod.color}25` }}>
            <div className="p-6 pb-0">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: `${prod.color}18`, border: `1px solid ${prod.color}30` }}>
                  <prod.icon className="w-6 h-6" style={{ color: prod.color }} />
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: `${prod.color}18`, color: prod.color, border: `1px solid ${prod.color}30` }}>{prod.tag}</span>
              </div>
              <h3 className="text-white font-bold text-xl mb-2 display">{prod.name}</h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "#6b6b8a" }}>{prod.desc}</p>
              <ul className="space-y-2 mb-6">
                {prod.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2.5">
                    <Check className="w-3.5 h-3.5 shrink-0" style={{ color: prod.color }} />
                    <span className="text-slate-300 text-xs">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 pt-0 flex gap-2">
              <button onClick={() => go("contact")} className="gbtn flex-1 py-2.5 rounded-xl text-white text-sm font-semibold cursor-pointer">Get Access</button>
              <button className="gc flex-1 py-2.5 rounded-xl text-slate-300 text-sm cursor-pointer hover:text-white transition-colors">Learn More</button>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

// ─── PRICING PAGE ─────────────────────────────────────────────────────────────
function PricingPage({ go }: { go: (p: string) => void }) {
  return (
    <PageShell badge="Pricing" title="Transparent Plans for" titleGt="Every Stage of Growth" sub="No hidden costs, no lock-in. Choose the engagement model that fits your goals.">
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
        {PRICING.map((plan, i) => (
          <div key={i} className="relative rounded-2xl p-6" style={{
            background: plan.popular ? "linear-gradient(135deg,rgba(124,58,237,.14),rgba(79,70,229,.09))" : "rgba(10,10,30,.55)",
            border: plan.popular ? "1px solid rgba(124,58,237,.45)" : "1px solid rgba(255,255,255,.08)",
            boxShadow: plan.popular ? "0 0 70px rgba(124,58,237,.14)" : "none",
          }}>
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="gbtn px-4 py-1 rounded-full text-xs font-bold text-white">Most Popular</span>
              </div>
            )}
            <h3 className="text-white font-bold text-xl mb-1 display">{plan.name}</h3>
            <p className="text-sm mb-5" style={{ color: "#6b6b8a" }}>{plan.desc}</p>
            <div className="flex items-baseline gap-1 mb-6">
              {plan.price !== "Custom" ? (
                <><span className="text-slate-400">$</span><span className="text-4xl font-bold text-white display">{plan.price}</span><span className="text-slate-400 text-sm">{plan.period}</span></>
              ) : <span className="text-4xl font-bold gt display">Custom</span>}
            </div>
            <ul className="space-y-2.5 mb-6">
              {plan.features.map((f, j) => (
                <li key={j} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm">{f}</span>
                </li>
              ))}
            </ul>
            <button onClick={() => go("contact")} className={`w-full py-3 rounded-xl font-semibold text-sm cursor-pointer transition-all ${plan.popular ? "gbtn text-white" : "gc text-white hover:bg-white/10"}`}>{plan.cta}</button>
          </div>
        ))}
      </div>
      <div className="gc rounded-2xl p-8 text-center max-w-2xl mx-auto">
        <h3 className="text-white font-bold text-xl mb-2 display">Need a custom engagement?</h3>
        <p className="text-slate-400 text-sm mb-6">We also offer project-based, dedicated team, and outcome-based pricing models. Let's discuss what works best for you.</p>
        <PrimaryBtn onClick={() => go("contact")} cls="mx-auto">Schedule a Call <ArrowRight className="w-4 h-4" /></PrimaryBtn>
      </div>
    </PageShell>
  );
}

// ─── TEAM PAGE ────────────────────────────────────────────────────────────────
function TeamPage({ go }: { go: (p: string) => void }) {
  return (
    <PageShell badge="Our Team" title="The Minds Behind" titleGt="NeoVertexSolution" sub="40+ engineers, designers, and researchers across Nepal and 10+ countries — united by craft and ambition.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {TEAM.map((m, i) => (
          <div key={i} className="gc rounded-2xl p-7 hc cursor-default">
            <div className="flex items-start gap-5">
              <div className="relative shrink-0">
                <img src={m.image} alt={m.name} className="w-20 h-20 rounded-2xl object-cover" style={{ border: "2px solid rgba(124,58,237,.35)" }} />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-400" style={{ border: "2px solid #0d0d22" }} />
              </div>
              <div>
                <h3 className="text-white font-bold mb-0.5 display">{m.name}</h3>
                <p className="text-violet-400 text-sm mb-3">{m.role}</p>
                <div className="flex gap-2">
                  {[Linkedin, Twitter, Github].map((Icon, j) => (
                    <a key={j} href="#" className="w-7 h-7 gc rounded-lg flex items-center justify-center transition-colors hover:text-violet-400" style={{ color: "#4b4b6a" }}>
                      <Icon className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed my-4" style={{ color: "#8b8ba7" }}>{m.bio}</p>
            <div className="flex flex-wrap gap-1.5">
              {m.skills.map(skill => (
                <span key={skill} className="text-xs px-2.5 py-1 rounded-lg text-violet-300" style={{ background: "rgba(124,58,237,.12)", border: "1px solid rgba(124,58,237,.22)" }}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
        <div className="gc rounded-2xl p-7 flex flex-col items-center justify-center text-center" style={{ border: "2px dashed rgba(124,58,237,.25)" }}>
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4" style={{ background: "rgba(124,58,237,.12)", border: "1px solid rgba(124,58,237,.25)" }}>
            <Plus className="w-6 h-6 text-violet-400" />
          </div>
          <h3 className="text-white font-bold mb-2 display">Join Our Team</h3>
          <p className="text-sm mb-4" style={{ color: "#6b6b8a" }}>We're hiring passionate engineers and designers to join our global team.</p>
          <button className="gbtn px-4 py-2 rounded-xl text-white text-sm font-semibold cursor-pointer">View Openings</button>
        </div>
      </div>
    </PageShell>
  );
}

// ─── CAREERS ──────────────────────────────────────────────────────────────────
function CareersPage({ go }: { go: (p: string) => void }) {
  return (
    <PageShell badge="Careers" title="Build The Future" titleGt="Work With Us" sub="Join a team of exceptional engineers and designers building the next generation of AI-powered digital experiences.">
      <div className="grid lg:grid-cols-3 gap-8 mb-16">
        {[{ icon: Zap, title: "Remote First", desc: "Work from anywhere in the world. We have team members across Nepal, India, Europe, and North America." },
          { icon: Brain, title: "AI-Powered Work", desc: "We use the latest AI tools daily — GitHub Copilot, Claude, and custom LLM tooling across all workflows." },
          { icon: TrendingUp, title: "Rapid Growth", desc: "Fast career progression with a flat structure. Your impact is noticed and rewarded quickly." }].map((b, i) => (
          <div key={i} className="gc rounded-2xl p-6 hc">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: "rgba(124,58,237,.15)", border: "1px solid rgba(124,58,237,.25)" }}>
              <b.icon className="w-5 h-5 text-violet-400" />
            </div>
            <h3 className="text-white font-semibold mb-2">{b.title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: "#6b6b8a" }}>{b.desc}</p>
          </div>
        ))}
      </div>
      <h2 className="text-2xl font-bold text-white mb-6 display">Open Positions</h2>
      <div className="space-y-3">
        {CAREERS.map((job, i) => (
          <div key={i} className="gc rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hc">
            <div className="flex-1">
              <h3 className="text-white font-semibold mb-1">{job.title}</h3>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-xs text-violet-400">{job.dept}</span>
                <span className="text-xs" style={{ color: "#4b4b6a" }}>{job.loc}</span>
                <span className="text-xs" style={{ color: "#4b4b6a" }}>{job.type}</span>
                <span className="text-xs" style={{ color: "#3b3b5a" }}>Posted {job.posted}</span>
              </div>
            </div>
            <button className="gbtn px-5 py-2 rounded-xl text-white text-sm font-semibold cursor-pointer shrink-0">Apply Now</button>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

// ─── BLOG ─────────────────────────────────────────────────────────────────────
function BlogPage({ go }: { go: (p: string) => void }) {
  return (
    <PageShell badge="Blog" title="Ideas, Insights &" titleGt="Technical Deep-Dives" sub="Our engineers and researchers share learnings from 150+ projects across AI, cloud, and modern software architecture.">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[...BLOG, ...BLOG.map(b => ({ ...b, title: "Advanced " + b.title }))].slice(0, 9).map((b, i) => (
          <div key={i} className="gc rounded-2xl overflow-hidden hc cursor-pointer">
            <div className="h-48 overflow-hidden" style={{ background: "#0d0d22" }}>
              <img src={b.image} alt={b.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: "rgba(124,58,237,.15)", color: "#c4b5fd", border: "1px solid rgba(124,58,237,.25)" }}>{b.category}</span>
                <span className="text-xs" style={{ color: "#4b4b6a" }}>{b.read}</span>
              </div>
              <h3 className="text-white font-semibold text-sm leading-snug mb-2">{b.title}</h3>
              <p className="text-xs leading-relaxed mb-4 clip2" style={{ color: "#6b6b8a" }}>{b.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: "#4b4b6a" }}>{b.date}</span>
                <ArrowRight className="w-4 h-4 text-violet-400" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

// ─── FAQ PAGE ─────────────────────────────────────────────────────────────────
function FAQPage({ go }: { go: (p: string) => void }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <PageShell badge="FAQ" title="Answers to" titleGt="Common Questions" sub="Everything you need to know about working with NeoVertexSolution. Can't find your answer? Contact us directly.">
      <div className="max-w-3xl mx-auto space-y-2.5">
        {FAQS.map((f, i) => (
          <div key={i} className="gc rounded-2xl overflow-hidden">
            <button className="w-full flex items-center justify-between p-5 text-left cursor-pointer" onClick={() => setOpen(open === i ? null : i)}>
              <span className="text-white font-medium text-sm pr-4">{f.q}</span>
              <div className="shrink-0 w-7 h-7 rounded-xl gcb flex items-center justify-center" style={{ border: "1px solid rgba(124,58,237,.3)" }}>
                {open === i ? <Minus className="w-3 h-3 text-violet-400" /> : <Plus className="w-3 h-3 text-violet-400" />}
              </div>
            </button>
            {open === i && <div className="px-5 pb-5"><p className="text-sm leading-relaxed" style={{ color: "#8b8ba7" }}>{f.a}</p></div>}
          </div>
        ))}
      </div>
    </PageShell>
  );
}

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
function ContactPage({ go }: { go: (p: string) => void }) {
  // NOTE: UI unchanged; only submit handler wired to backend.
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Local UI state only (no layout change)
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [budget, setBudget] = useState("< $10,000");
  const [message, setMessage] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    const fullName = `${firstName} ${lastName}`.trim();

    if (!firstName.trim()) errs.firstName = "First name is required.";
    if (!lastName.trim()) errs.lastName = "Last name is required.";
    if (!email.trim()) errs.email = "Email is required.";
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = "Enter a valid email.";

    // Phone is not collected in current UI; backend must accept SenderEmail+Name+Content only.
    if (!message.trim()) errs.message = "Message is required.";

    if (!fullName.trim() || fullName.length < 2) errs.fullName = "Name is required.";

    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    setErrorMsg(null);

    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      const payload = {
        senderName: `${firstName} ${lastName}`.trim(),
        senderEmail: email.trim(),
        subject: `Contact Request - ${budget}`,
        content: `Company: ${company || "N/A"}\nBudget Range: ${budget}\n\n${message}`,
      };

      const apiBase = (import.meta as any).env?.VITE_API_BASE_URL || "";
      const res = await fetch(`${apiBase}/api/Messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const text = await res.text();
      const json = text ? (() => { try { return JSON.parse(text); } catch { return undefined; } })() : undefined;

      if (!res.ok) {
        const msg = json?.message || json?.title || json?.detail || `Request failed (${res.status})`;
        throw new Error(msg);
      }

      setSuccessMsg("Message sent! We'll respond within 24 hours.");
      setFieldErrors({});
      setFirstName("");
      setLastName("");
      setEmail("");
      setCompany("");
      setBudget("< $10,000");
      setMessage("");
    } catch (err: any) {
      setErrorMsg(err?.message || "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageShell badge="Contact" title="Start a Conversation" titleGt="Let's Build Together">
      <div className="grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {[{ I: Mail, l: "Email Us", v: "neovertexsolutions@gmail.com" }, { I: Phone, l: "Call Us", v: "+977 9840043001, +977 9762327835" }, { I: MessageSquare, l: "Live Chat", v: "Available 9am–6pm NPT" }, { I: MapPin, l: "Visit Us", v: "Butwal, Bhairahawa, Nepal" }].map(({ I, l, v }, i) => (
            <div key={i} className="gc rounded-2xl p-5 flex items-start gap-4 hc cursor-default">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(124,58,237,.15)", border: "1px solid rgba(124,58,237,.25)" }}>
                <I className="w-4 h-4 text-violet-400" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm mb-0.5">{l}</div>
                <div className="text-sm" style={{ color: "#6b6b8a", whiteSpace: "pre-line" }}>{v}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="lg:col-span-3 gc rounded-2xl p-8">
          <h3 className="text-white font-bold text-xl mb-6 display">Send a Message</h3>

          {/* Toasts (no layout change; placed at top of form container) */}
          {successMsg && (
            <div className="mb-4" style={{ background: "rgba(16,185,129,.12)", border: "1px solid rgba(16,185,129,.35)", color: "#86efac", padding: "10px 12px", borderRadius: 12 }}>
              {successMsg}
            </div>
          )}
          {errorMsg && (
            <div className="mb-4" style={{ background: "rgba(239,68,68,.12)", border: "1px solid rgba(239,68,68,.35)", color: "#fca5a5", padding: "10px 12px", borderRadius: 12 }}>
              {errorMsg}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">First Name</label>
                <input
                  type="text"
                  placeholder="John"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-white text-sm transition-all"
                  style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }}
                />
                {fieldErrors.firstName && <div className="text-[11px] mt-1" style={{ color: "#fca5a5" }}>{fieldErrors.firstName}</div>}
              </div>
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">Last Name</label>
                <input
                  type="text"
                  placeholder="Smith"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-white text-sm transition-all"
                  style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }}
                />
                {fieldErrors.lastName && <div className="text-[11px] mt-1" style={{ color: "#fca5a5" }}>{fieldErrors.lastName}</div>}
              </div>
            </div>

            <div>
              <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">Email</label>
              <input
                type="email"
                placeholder="john@company.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-white text-sm transition-all"
                style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }}
              />
              {fieldErrors.email && <div className="text-[11px] mt-1" style={{ color: "#fca5a5" }}>{fieldErrors.email}</div>}
            </div>

            <div>
              <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">Company</label>
              <input
                type="text"
                placeholder="Your company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-white text-sm transition-all"
                style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }}
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">Budget Range</label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-slate-300 text-sm cursor-pointer"
                style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }}
              >
                {["< $10,000","$10K – $50K","$50K – $200K","$200K+","Let's discuss"].map(o => (
                  <option key={o} value={o} style={{ background: "#0d0d22" }}>{o}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">Message</label>
              <textarea
                placeholder="Tell us about your project, goals, and timeline..."
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-white text-sm resize-none transition-all"
                style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }}
              />
              {fieldErrors.message && <div className="text-[11px] mt-1" style={{ color: "#fca5a5" }}>{fieldErrors.message}</div>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full gbtn py-4 rounded-xl text-white font-semibold flex items-center justify-center gap-2 cursor-pointer"
              style={{ opacity: loading ? 0.7 : 1, cursor: loading ? "not-allowed" : "pointer" }}
            >
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <span style={{ width: 12, height: 12, borderRadius: 999, border: "2px solid rgba(255,255,255,.35)", borderTopColor: "rgba(255,255,255,1)", display: "inline-block", animation: "spin 1s linear infinite" }} />
                  Sending...
                </span>
              ) : (
                <>
                  Send Message <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </PageShell>
  );
}


// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function DashboardPage({ go }: { go: (p: string) => void }) {
  const [tab, setTab] = useState("overview");
  const nav = [
    { id: "overview", l: "Overview", I: Layout },
    { id: "projects", l: "Projects", I: Briefcase },
    { id: "analytics", l: "Analytics", I: BarChart3 },
    { id: "clients", l: "Clients", I: Users },
    { id: "tasks", l: "Tasks", I: CheckCircle },
    { id: "settings", l: "Settings", I: Settings },
  ];

  const sideStyle = { background: "#08081a", borderRight: "1px solid rgba(255,255,255,.06)", minHeight: "100vh", width: 220 };
  const mainStyle = { background: "#060614", flex: 1, minHeight: "100vh", overflowY: "auto" as const };

  const tasks = [
    { t: "Review NeuroCommerce API PR", done: false, p: "High" },
    { t: "Update HealthSync documentation", done: true, p: "Medium" },
    { t: "Deploy FinTech staging environment", done: false, p: "High" },
    { t: "Sprint planning — SmartCity IoT", done: false, p: "Medium" },
    { t: "Security audit — EduLearn Mobile", done: true, p: "Low" },
    { t: "Client call — LogiChain ERP", done: false, p: "High" },
  ];
  const [tasksDone, setTasksDone] = useState<boolean[]>(tasks.map(t => t.done));

  return (
    <div className="flex" style={{ background: "#060614", color: "#f0f0ff", minHeight: "100vh" }}>
      {/* Sidebar */}
      <aside style={sideStyle} className="fixed left-0 top-0 bottom-0 z-30 hidden md:flex flex-col">
        <div className="p-5 pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,.05)" }}>
          <button onClick={() => go("home")} className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)" }}>
              <div className="w-2.5 h-2.5 border-[1.5px] border-white rounded-sm" style={{ transform: "rotate(45deg)" }} />
            </div>
            <span className="text-white font-bold text-sm display">NeoVertex</span>
          </button>
        </div>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {nav.map(({ id, l, I }) => (
            <button key={id} onClick={() => setTab(id)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left cursor-pointer transition-all ${tab === id ? "sb-active" : "sb-link"}`}>
              <I className="w-4 h-4 shrink-0" /> {l}
            </button>
          ))}
        </nav>
        <div className="p-3 pb-5" style={{ borderTop: "1px solid rgba(255,255,255,.05)" }}>
          <div className="flex items-center gap-3 px-3 py-2.5">
            <img src={TEAM[0].image} alt={TEAM[0].name} className="w-8 h-8 rounded-xl object-cover" />
            <div>
              <div className="text-white text-xs font-semibold">{TEAM[0].name}</div>
              <div className="text-[10px]" style={{ color: "#4b4b6a" }}>Founder & CEO</div>
            </div>
          </div>
          <button onClick={() => go("admin")} className="w-full mt-2 flex items-center gap-2 px-3 py-2 rounded-xl text-xs sb-link cursor-pointer">
            <Settings className="w-3.5 h-3.5" /> Admin CMS
          </button>
          <button onClick={() => go("home")} className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs sb-link cursor-pointer">
            <ChevronLeft className="w-3.5 h-3.5" /> Back to Site
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ ...mainStyle, marginLeft: 0 }} className="md:ml-[220px] w-full">
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4" style={{ background: "rgba(6,6,20,.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,.05)" }}>
          <div>
            <h1 className="text-white font-bold display">Client Dashboard</h1>
            <p className="text-xs" style={{ color: "#4b4b6a" }}>Welcome back, Rahul · Monday, January 13, 2025</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#4b4b6a" }} />
              <input placeholder="Search..." className="pl-9 pr-4 py-2 rounded-xl text-sm text-white" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)", width: 200 }} />
            </div>
            <button className="w-9 h-9 gc rounded-xl flex items-center justify-center relative cursor-pointer">
              <Bell className="w-4 h-4 text-slate-400" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-violet-500" />
            </button>
            <img src={TEAM[0].image} alt={TEAM[0].name} className="w-9 h-9 rounded-xl object-cover" style={{ border: "1px solid rgba(124,58,237,.3)" }} />
          </div>
        </div>

        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { l: "Total Revenue", v: "$530K", c: "#7c3aed", t: "+22.4% vs last year", I: DollarSign },
              { l: "Active Projects", v: "24",   c: "#06b6d4", t: "3 due this week", I: Briefcase },
              { l: "Enterprise Clients", v: "18", c: "#10b981", t: "+3 this quarter", I: Users },
              { l: "Completion Rate", v: "94%",  c: "#f59e0b", t: "Above 90% target", I: TrendingUp },
            ].map(({ l, v, c, t, I }) => (
              <div key={l} className="gc rounded-2xl p-5 hc cursor-default">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs" style={{ color: "#6b6b8a" }}>{l}</span>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${c}18` }}>
                    <I className="w-4 h-4" style={{ color: c }} />
                  </div>
                </div>
                <div className="text-3xl font-bold mb-1 display" style={{ color: c }}>{v}</div>
                <div className="text-xs" style={{ color: "#4b4b6a" }}>{t}</div>
              </div>
            ))}
          </div>

          {tab === "overview" && (
            <>
              {/* Charts row */}
              <div className="grid lg:grid-cols-3 gap-5 mb-5">
                <div className="lg:col-span-2 gc rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h3 className="text-white font-semibold display">Revenue Overview</h3>
                      <p className="text-xs" style={{ color: "#4b4b6a" }}>2025 · Monthly breakdown in thousands</p>
                    </div>
                    <select className="text-xs rounded-lg px-3 py-1.5 cursor-pointer" style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)", color: "#c4b5fd" }}>
                      <option style={{ background: "#0d0d22" }}>2025</option>
                    </select>
                  </div>
                  <ResponsiveContainer width="100%" height={220}>
                    <AreaChart data={REV_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="gProfit" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.05)" />
                      <XAxis dataKey="m" tick={{ fill: "#4b4b6a", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: "#4b4b6a", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: "#0d0d22", border: "1px solid rgba(255,255,255,.1)", borderRadius: 12, color: "#f0f0ff" }} />
                      <Area type="monotone" dataKey="rev" stroke="#7c3aed" strokeWidth={2} fill="url(#gRev)" name="Revenue" />
                      <Area type="monotone" dataKey="profit" stroke="#06b6d4" strokeWidth={2} fill="url(#gProfit)" name="Profit" />
                      <Legend wrapperStyle={{ fontSize: 11, color: "#6b6b8a" }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="gc rounded-2xl p-5">
                  <h3 className="text-white font-semibold mb-1 display">Project Mix</h3>
                  <p className="text-xs mb-4" style={{ color: "#4b4b6a" }}>By service category</p>
                  <ResponsiveContainer width="100%" height={160}>
                    <PieChart>
                      <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={3} dataKey="value">
                        {PIE_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
                      </Pie>
                      <Tooltip contentStyle={{ background: "#0d0d22", border: "1px solid rgba(255,255,255,.1)", borderRadius: 12, color: "#f0f0ff" }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-1.5 mt-2">
                    {PIE_DATA.map(d => (
                      <div key={d.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                          <span className="text-xs" style={{ color: "#8b8ba7" }}>{d.name}</span>
                        </div>
                        <span className="text-xs font-semibold text-white">{d.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Projects list */}
              <div className="gc rounded-2xl overflow-hidden mb-5">
                <div className="flex items-center justify-between p-5 pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,.05)" }}>
                  <h3 className="text-white font-semibold display">Active Projects</h3>
                  <button className="text-xs text-violet-400 hover:text-violet-300 cursor-pointer transition-colors">View all</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr style={{ borderBottom: "1px solid rgba(255,255,255,.04)" }}>
                        {["Project","Client","Status","Deadline","Value","Team"].map(h => <th key={h} className="text-left px-5 py-3 text-xs uppercase tracking-widest" style={{ color: "#4b4b6a" }}>{h}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {ADM_PROJECTS.map((p, i) => (
                        <tr key={i} className="transition-colors" style={{ borderBottom: "1px solid rgba(255,255,255,.03)" }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.02)"} onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
                          <td className="px-5 py-3.5 text-white text-sm font-medium">{p.name}</td>
                          <td className="px-5 py-3.5 text-sm" style={{ color: "#8b8ba7" }}>{p.client}</td>
                          <td className="px-5 py-3.5"><StatusPill s={p.status} /></td>
                          <td className="px-5 py-3.5 text-sm mono" style={{ color: "#6b6b8a" }}>{p.deadline}</td>
                          <td className="px-5 py-3.5 text-sm font-semibold text-violet-400 mono">{p.value}</td>
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-1">
                              {Array(Math.min(p.team, 4)).fill(0).map((_, j) => (
                                <div key={j} className="w-6 h-6 rounded-lg overflow-hidden -ml-1 first:ml-0" style={{ border: "1px solid rgba(124,58,237,.25)" }}>
                                  <img src={`https://images.unsplash.com/photo-${["1507003211169-0a1dd7228f2d","1560250097-0b93528c311a","1519085360753-af0119f7cbe7","1573496359142-b8d87734a5a2"][j % 4]}?w=50&h=50&fit=crop`} alt="" className="w-full h-full object-cover" />
                                </div>
                              ))}
                              {p.team > 4 && <span className="text-[10px] text-slate-500 ml-1">+{p.team - 4}</span>}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Activity */}
              <div className="gc rounded-2xl p-5">
                <h3 className="text-white font-semibold mb-4 display">Recent Activity</h3>
                <div className="space-y-3">
                  {[
                    { c: "#10b981", t: "NeuroCommerce AI", e: "Sprint 4 successfully deployed to production", ts: "2 minutes ago" },
                    { c: "#06b6d4", t: "HealthSync v2.0",  e: "Code review complete — 0 critical issues", ts: "14 minutes ago" },
                    { c: "#7c3aed", t: "FinTech Dashboard", e: "Client approved Stage 2 deliverables", ts: "1 hour ago" },
                    { c: "#f59e0b", t: "SmartCity IoT",    e: "New PR opened: Feature/sensor-aggregation", ts: "2 hours ago" },
                    { c: "#ec4899", t: "EduLearn Mobile",  e: "Security audit report delivered to client", ts: "4 hours ago" },
                  ].map((a, i) => (
                    <div key={i} className="flex items-start gap-3 py-2.5" style={{ borderBottom: i < 4 ? "1px solid rgba(255,255,255,.04)" : "none" }}>
                      <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: a.c }} />
                      <div className="flex-1">
                        <span className="text-white text-sm font-medium">{a.t}</span>
                        <span className="text-sm mx-2" style={{ color: "#4b4b6a" }}>·</span>
                        <span className="text-sm" style={{ color: "#8b8ba7" }}>{a.e}</span>
                      </div>
                      <span className="text-xs shrink-0" style={{ color: "#3b3b5a" }}>{a.ts}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === "projects" && (
            <div className="gc rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between p-5" style={{ borderBottom: "1px solid rgba(255,255,255,.05)" }}>
                <h3 className="text-white font-semibold display">All Projects</h3>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#4b4b6a" }} />
                    <input placeholder="Search projects..." className="pl-8 pr-3 py-2 rounded-xl text-xs text-white" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)", width: 180 }} />
                  </div>
                  <button className="gc px-3 py-2 rounded-xl flex items-center gap-1.5 text-xs text-slate-400 cursor-pointer hover:text-white transition-colors">
                    <Filter className="w-3.5 h-3.5" /> Filter
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead><tr style={{ borderBottom: "1px solid rgba(255,255,255,.04)" }}>
                    {["#","Project Name","Client","Status","Deadline","Value","Team","Actions"].map(h => <th key={h} className="text-left px-5 py-3 text-xs uppercase tracking-widest" style={{ color: "#4b4b6a" }}>{h}</th>)}
                  </tr></thead>
                  <tbody>
                    {ADM_PROJECTS.map((p, i) => (
                      <tr key={i} className="cursor-pointer transition-colors" style={{ borderBottom: "1px solid rgba(255,255,255,.03)" }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.02)"} onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
                        <td className="px-5 py-3.5 text-xs mono" style={{ color: "#4b4b6a" }}>#{p.id.toString().padStart(3,"0")}</td>
                        <td className="px-5 py-3.5 text-white text-sm font-semibold">{p.name}</td>
                        <td className="px-5 py-3.5 text-sm" style={{ color: "#8b8ba7" }}>{p.client}</td>
                        <td className="px-5 py-3.5"><StatusPill s={p.status} /></td>
                        <td className="px-5 py-3.5 text-sm mono" style={{ color: "#6b6b8a" }}>{p.deadline}</td>
                        <td className="px-5 py-3.5 text-sm font-semibold text-violet-400 mono">{p.value}</td>
                        <td className="px-5 py-3.5 text-xs" style={{ color: "#6b6b8a" }}>{p.team} members</td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-1">
                            <button className="w-7 h-7 gc rounded-lg flex items-center justify-center cursor-pointer hover:text-violet-400 transition-colors" style={{ color: "#4b4b6a" }}><Edit className="w-3 h-3" /></button>
                            <button className="w-7 h-7 gc rounded-lg flex items-center justify-center cursor-pointer hover:text-red-400 transition-colors" style={{ color: "#4b4b6a" }}><Trash2 className="w-3 h-3" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "analytics" && (
            <div className="grid gap-5">
              <div className="gc rounded-2xl p-5">
                <h3 className="text-white font-semibold mb-1 display">Revenue vs Expenses</h3>
                <p className="text-xs mb-5" style={{ color: "#4b4b6a" }}>Full year 2025 · USD thousands</p>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={REV_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.05)" />
                    <XAxis dataKey="m" tick={{ fill: "#4b4b6a", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#4b4b6a", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: "#0d0d22", border: "1px solid rgba(255,255,255,.1)", borderRadius: 12, color: "#f0f0ff" }} />
                    <Bar dataKey="rev" fill="#7c3aed" radius={[4,4,0,0]} name="Revenue" />
                    <Bar dataKey="exp" fill="#4f46e5" radius={[4,4,0,0]} name="Expenses" />
                    <Bar dataKey="profit" fill="#06b6d4" radius={[4,4,0,0]} name="Profit" />
                    <Legend wrapperStyle={{ fontSize: 11, color: "#6b6b8a" }} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {[{ l: "Avg Project Value", v: "$68,500", c: "#7c3aed" }, { l: "Client Lifetime Value", v: "$284K", c: "#06b6d4" }, { l: "Monthly Recurring", v: "$42K", c: "#10b981" }].map(({ l, v, c }) => (
                  <div key={l} className="gc rounded-2xl p-5 text-center hc cursor-default">
                    <div className="text-3xl font-bold mono mb-1" style={{ color: c }}>{v}</div>
                    <div className="text-sm" style={{ color: "#6b6b8a" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "clients" && (
            <div className="gc rounded-2xl overflow-hidden">
              <div className="p-5" style={{ borderBottom: "1px solid rgba(255,255,255,.05)" }}>
                <h3 className="text-white font-semibold display">Enterprise Clients</h3>
              </div>
              <div className="divide-y" style={{ borderColor: "rgba(255,255,255,.04)" }}>
                {[["RetailTech Corp","E-Commerce","4 projects","$180K","Active"],["MedCare Solutions","Healthcare","2 projects","$156K","Active"],["Alpha Capital","FinTech","1 project","$92K","Active"],["Metro Authority","Government","1 project","$135K","In Progress"],["EdTech Ventures","Education","1 project","$53K","Active"]].map(([name, ind, proj, val, status], i) => (
                  <div key={i} className="flex items-center gap-5 p-5 transition-colors cursor-pointer" onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.02)"} onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm" style={{ background: `${["#7c3aed","#06b6d4","#4f46e5","#10b981","#f59e0b"][i]}22`, color: ["#7c3aed","#06b6d4","#4f46e5","#10b981","#f59e0b"][i] }}>{name[0]}</div>
                    <div className="flex-1">
                      <div className="text-white font-semibold text-sm">{name}</div>
                      <div className="text-xs" style={{ color: "#4b4b6a" }}>{ind} · {proj}</div>
                    </div>
                    <div className="text-violet-400 font-semibold mono text-sm">{val}</div>
                    <StatusPill s={status} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "tasks" && (
            <div className="gc rounded-2xl p-5">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-white font-semibold display">Task Board</h3>
                <button className="gbtn px-4 py-2 rounded-xl text-white text-sm font-semibold cursor-pointer flex items-center gap-1.5"><Plus className="w-3.5 h-3.5" /> Add Task</button>
              </div>
              <div className="space-y-2.5">
                {tasks.map((t, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-xl transition-colors cursor-pointer" style={{ background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.05)" }}>
                    <button onClick={() => { const n = [...tasksDone]; n[i] = !n[i]; setTasksDone(n); }} className="w-5 h-5 rounded-lg flex items-center justify-center shrink-0 cursor-pointer transition-all" style={{ background: tasksDone[i] ? "rgba(124,58,237,.3)" : "rgba(255,255,255,.06)", border: `1px solid ${tasksDone[i] ? "rgba(124,58,237,.5)" : "rgba(255,255,255,.1)"}` }}>
                      {tasksDone[i] && <Check className="w-3 h-3 text-violet-400" />}
                    </button>
                    <span className="flex-1 text-sm" style={{ color: tasksDone[i] ? "#4b4b6a" : "#c4c4d0", textDecoration: tasksDone[i] ? "line-through" : "none" }}>{t.t}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-lg font-medium ${t.p === "High" ? "text-red-300 bg-red-500/15" : t.p === "Medium" ? "text-yellow-300 bg-yellow-500/15" : "text-slate-400 bg-slate-500/15"}`}>{t.p}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "settings" && (
            <div className="gc rounded-2xl p-8 max-w-2xl">
              <h3 className="text-white font-bold text-lg mb-6 display">Account Settings</h3>
              <div className="space-y-5">
                <div className="flex items-center gap-4 pb-5" style={{ borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                  <img src={TEAM[0].image} alt="Avatar" className="w-16 h-16 rounded-2xl object-cover" style={{ border: "2px solid rgba(124,58,237,.35)" }} />
                  <div>
                    <div className="text-white font-semibold mb-1">{TEAM[0].name}</div>
                    <div className="text-sm mb-2" style={{ color: "#6b6b8a" }}>rahul@neovertex.io</div>
                    <button className="text-xs text-violet-400 hover:text-violet-300 cursor-pointer transition-colors">Change photo</button>
                  </div>
                </div>
                {[["Full Name", "Rahul Pal", "text"], ["Email", "rahul@neovertex.io", "email"], ["Role", "Founder & CEO", "text"], ["Phone", "+977 9800-000000", "tel"]].map(([l, v, t]) => (
                  <div key={l as string}>
                    <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">{l}</label>
                    <input type={t as string} defaultValue={v as string} className="w-full px-4 py-3 rounded-xl text-white text-sm transition-all" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }} />
                  </div>
                ))}
                <button className="gbtn px-6 py-3 rounded-xl text-white font-semibold text-sm cursor-pointer">Save Changes</button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// ─── ADMIN CMS ────────────────────────────────────────────────────────────────
function AdminPage({ go }: { go: (p: string) => void }) {
  const [tab, setTab] = useState("overview");
  const nav = [
    { id: "overview", l: "Overview",   I: Layout },
    { id: "projects", l: "Projects",   I: Briefcase },
    { id: "users",    l: "Users",      I: Users },
    { id: "content",  l: "Blog / CMS", I: FileText },
    { id: "media",    l: "Media",      I: Image },
    { id: "seo",      l: "SEO",        I: Search },
    { id: "roles",    l: "Roles",      I: Lock },
    { id: "settings", l: "Settings",   I: Settings },
  ];

  const MEDIA_IMGS = [
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop",
    "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=300&h=200&fit=crop",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop",
    "https://images.unsplash.com/photo-1555421689-d68471e189f2?w=300&h=200&fit=crop",
    "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=300&h=200&fit=crop",
    "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=300&h=200&fit=crop",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300&h=200&fit=crop",
  ];

  const ROLES = [
    { name: "Super Admin", perms: ["All permissions"], users: 1, color: "#7c3aed" },
    { name: "Admin",       perms: ["Manage users","Manage projects","View analytics"], users: 2, color: "#4f46e5" },
    { name: "Developer",   perms: ["Manage projects","Edit content"], users: 8, color: "#06b6d4" },
    { name: "Designer",    perms: ["Edit media","Edit content","View analytics"], users: 4, color: "#10b981" },
    { name: "Client",      perms: ["View projects","View reports"], users: 18, color: "#f59e0b" },
  ];

  return (
    <div className="flex" style={{ background: "#060614", color: "#f0f0ff", minHeight: "100vh" }}>
      {/* Sidebar */}
      <aside style={{ background: "#08081a", borderRight: "1px solid rgba(255,255,255,.06)", width: 230, minHeight: "100vh" }} className="fixed left-0 top-0 bottom-0 z-30 hidden md:flex flex-col">
        <div className="p-5 pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,.05)" }}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)" }}>
              <div className="w-2.5 h-2.5 border-[1.5px] border-white rounded-sm" style={{ transform: "rotate(45deg)" }} />
            </div>
            <div>
              <div className="text-white font-bold text-xs display">NeoVertex</div>
              <div className="text-[10px]" style={{ color: "#4b4b6a" }}>Admin CMS</div>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {nav.map(({ id, l, I }) => (
            <button key={id} onClick={() => setTab(id)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left cursor-pointer transition-all ${tab === id ? "sb-active" : "sb-link"}`}>
              <I className="w-4 h-4 shrink-0" /> {l}
            </button>
          ))}
        </nav>
        <div className="p-3 pb-5 space-y-1" style={{ borderTop: "1px solid rgba(255,255,255,.05)" }}>
          <button onClick={() => go("dashboard")} className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs sb-link cursor-pointer"><Layout className="w-3.5 h-3.5" /> Client View</button>
          <button onClick={() => go("home")} className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs sb-link cursor-pointer"><ChevronLeft className="w-3.5 h-3.5" /> Back to Site</button>
        </div>
      </aside>

      <main className="md:ml-[230px] w-full" style={{ background: "#060614" }}>
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4" style={{ background: "rgba(6,6,20,.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,.05)" }}>
          <div>
            <h1 className="text-white font-bold display">Admin CMS</h1>
            <p className="text-xs" style={{ color: "#4b4b6a" }}>NeoVertexSolution · Content Management System</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="gc px-3 py-2 rounded-xl flex items-center gap-1.5 text-xs text-slate-400 cursor-pointer hover:text-white transition-colors"><Bell className="w-3.5 h-3.5" /> Notifications</button>
            <img src={TEAM[0].image} alt="Admin" className="w-8 h-8 rounded-xl object-cover" style={{ border: "1px solid rgba(124,58,237,.3)" }} />
          </div>
        </div>

        <div className="p-6">
          {tab === "overview" && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {[
                  { l: "Total Projects", v: "24",   c: "#7c3aed", sub: "6 completed this month" },
                  { l: "Team Members",   v: "42",   c: "#06b6d4", sub: "3 new this quarter" },
                  { l: "Blog Posts",     v: "38",   c: "#10b981", sub: "5 drafts pending" },
                  { l: "Media Files",    v: "284",  c: "#f59e0b", sub: "12 uploaded today" },
                ].map(({ l, v, c, sub }) => (
                  <div key={l} className="gc rounded-2xl p-5">
                    <div className="text-xs mb-2" style={{ color: "#6b6b8a" }}>{l}</div>
                    <div className="text-3xl font-bold mb-1 display" style={{ color: c }}>{v}</div>
                    <div className="text-xs" style={{ color: "#3b3b5a" }}>{sub}</div>
                  </div>
                ))}
              </div>
              <div className="grid lg:grid-cols-2 gap-5">
                <div className="gc rounded-2xl p-5">
                  <h3 className="text-white font-semibold mb-4 display">Site Traffic</h3>
                  <ResponsiveContainer width="100%" height={180}>
                    <AreaChart data={REV_DATA.map(d => ({ ...d, visits: d.rev * 142, pv: d.exp * 80 }))}>
                      <defs>
                        <linearGradient id="gVisits" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.04)" />
                      <XAxis dataKey="m" tick={{ fill: "#4b4b6a", fontSize: 10 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: "#4b4b6a", fontSize: 10 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: "#0d0d22", border: "1px solid rgba(255,255,255,.1)", borderRadius: 12, color: "#f0f0ff" }} />
                      <Area type="monotone" dataKey="visits" stroke="#7c3aed" strokeWidth={2} fill="url(#gVisits)" name="Visitors" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="gc rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-semibold display">System Health</h3>
                    <span className="text-xs text-green-400 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-400 apg inline-block" /> All systems operational</span>
                  </div>
                  <div className="space-y-3">
                    {[["API Gateway","99.98%","#10b981"],["Database Cluster","100%","#10b981"],["CDN Network","99.99%","#10b981"],["Email Service","98.5%","#f59e0b"],["AI Pipeline","99.2%","#10b981"]].map(([name, uptime, color]) => (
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
              </div>
            </>
          )}

          {tab === "projects" && (
            <div className="gc rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between p-5" style={{ borderBottom: "1px solid rgba(255,255,255,.05)" }}>
                <h3 className="text-white font-semibold display">Project Management</h3>
                <button className="gbtn px-4 py-2 rounded-xl text-white text-sm font-semibold cursor-pointer flex items-center gap-1.5"><Plus className="w-3.5 h-3.5" /> New Project</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead><tr style={{ borderBottom: "1px solid rgba(255,255,255,.04)" }}>
                    {["ID","Project","Client","Status","Deadline","Contract","Team","Actions"].map(h => <th key={h} className="text-left px-5 py-3 text-xs uppercase tracking-widest" style={{ color: "#4b4b6a" }}>{h}</th>)}
                  </tr></thead>
                  <tbody>
                    {ADM_PROJECTS.map((p, i) => (
                      <tr key={i} className="transition-colors" style={{ borderBottom: "1px solid rgba(255,255,255,.03)" }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.02)"} onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
                        <td className="px-5 py-3.5 text-xs mono" style={{ color: "#4b4b6a" }}>#{p.id.toString().padStart(3,"0")}</td>
                        <td className="px-5 py-3.5 text-white text-sm font-semibold">{p.name}</td>
                        <td className="px-5 py-3.5 text-sm" style={{ color: "#8b8ba7" }}>{p.client}</td>
                        <td className="px-5 py-3.5"><StatusPill s={p.status} /></td>
                        <td className="px-5 py-3.5 text-xs mono" style={{ color: "#6b6b8a" }}>{p.deadline}</td>
                        <td className="px-5 py-3.5 text-sm font-semibold text-violet-400 mono">{p.value}</td>
                        <td className="px-5 py-3.5 text-xs" style={{ color: "#6b6b8a" }}>{p.team} members</td>
                        <td className="px-5 py-3.5">
                          <div className="flex gap-1">
                            <button className="w-7 h-7 gc rounded-lg flex items-center justify-center cursor-pointer hover:text-violet-400 transition-colors" style={{ color: "#4b4b6a" }}><Edit className="w-3 h-3" /></button>
                            <button className="w-7 h-7 gc rounded-lg flex items-center justify-center cursor-pointer hover:text-blue-400 transition-colors" style={{ color: "#4b4b6a" }}><ExternalLink className="w-3 h-3" /></button>
                            <button className="w-7 h-7 gc rounded-lg flex items-center justify-center cursor-pointer hover:text-red-400 transition-colors" style={{ color: "#4b4b6a" }}><Trash2 className="w-3 h-3" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "users" && (
            <div className="gc rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between p-5" style={{ borderBottom: "1px solid rgba(255,255,255,.05)" }}>
                <h3 className="text-white font-semibold display">User Management</h3>
                <button className="gbtn px-4 py-2 rounded-xl text-white text-sm font-semibold cursor-pointer flex items-center gap-1.5"><Plus className="w-3.5 h-3.5" /> Invite User</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead><tr style={{ borderBottom: "1px solid rgba(255,255,255,.04)" }}>
                    {["User","Email","Role","Status","Joined","Actions"].map(h => <th key={h} className="text-left px-5 py-3 text-xs uppercase tracking-widest" style={{ color: "#4b4b6a" }}>{h}</th>)}
                  </tr></thead>
                  <tbody>
                    {ADM_USERS.map((u, i) => (
                      <tr key={i} className="transition-colors" style={{ borderBottom: "1px solid rgba(255,255,255,.03)" }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.02)"} onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-xl overflow-hidden shrink-0" style={{ border: "1px solid rgba(124,58,237,.25)" }}>
                              <img src={`https://images.unsplash.com/photo-${["1507003211169-0a1dd7228f2d","1560250097-0b93528c311a","1519085360753-af0119f7cbe7","1573496359142-b8d87734a5a2","1472099645785-5658abf4ff4e","1438761681033-6461ffad8d80"][i]}?w=60&h=60&fit=crop`} alt={u.name} className="w-full h-full object-cover" />
                            </div>
                            <span className="text-white text-sm font-semibold">{u.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-sm" style={{ color: "#6b6b8a" }}>{u.email}</td>
                        <td className="px-5 py-3.5">
                          <span className="text-xs px-2.5 py-1 rounded-lg text-violet-300" style={{ background: "rgba(124,58,237,.12)", border: "1px solid rgba(124,58,237,.22)" }}>{u.role}</span>
                        </td>
                        <td className="px-5 py-3.5"><StatusPill s={u.status} /></td>
                        <td className="px-5 py-3.5 text-xs" style={{ color: "#4b4b6a" }}>{u.joined}</td>
                        <td className="px-5 py-3.5">
                          <div className="flex gap-1">
                            <button className="w-7 h-7 gc rounded-lg flex items-center justify-center cursor-pointer hover:text-violet-400 transition-colors" style={{ color: "#4b4b6a" }}><Edit className="w-3 h-3" /></button>
                            <button className="w-7 h-7 gc rounded-lg flex items-center justify-center cursor-pointer hover:text-red-400 transition-colors" style={{ color: "#4b4b6a" }}><Trash2 className="w-3 h-3" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "content" && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-white font-semibold text-lg display">Blog & Content</h3>
                <button className="gbtn px-4 py-2 rounded-xl text-white text-sm font-semibold cursor-pointer flex items-center gap-1.5"><Plus className="w-3.5 h-3.5" /> New Post</button>
              </div>
              <div className="gc rounded-2xl overflow-hidden">
                <table className="w-full">
                  <thead><tr style={{ borderBottom: "1px solid rgba(255,255,255,.04)" }}>
                    {["Title","Category","Status","Author","Date","Actions"].map(h => <th key={h} className="text-left px-5 py-3 text-xs uppercase tracking-widest" style={{ color: "#4b4b6a" }}>{h}</th>)}
                  </tr></thead>
                  <tbody>
                    {[...BLOG, ...BLOG.map(b => ({ ...b, title: "[Draft] " + b.title }))].slice(0,6).map((b, i) => (
                      <tr key={i} className="transition-colors cursor-pointer" style={{ borderBottom: "1px solid rgba(255,255,255,.03)" }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.02)"} onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
                        <td className="px-5 py-3.5 text-white text-sm font-medium max-w-xs"><span className="line-clamp-1 block">{b.title}</span></td>
                        <td className="px-5 py-3.5"><span className="text-xs px-2.5 py-1 rounded-lg text-violet-300" style={{ background: "rgba(124,58,237,.12)", border: "1px solid rgba(124,58,237,.22)" }}>{b.category}</span></td>
                        <td className="px-5 py-3.5"><StatusPill s={i < 3 ? "Active" : "Planning"} /></td>
                        <td className="px-5 py-3.5 text-sm" style={{ color: "#6b6b8a" }}>{TEAM[i % 5].name}</td>
                        <td className="px-5 py-3.5 text-xs mono" style={{ color: "#4b4b6a" }}>{b.date}</td>
                        <td className="px-5 py-3.5">
                          <div className="flex gap-1">
                            <button className="w-7 h-7 gc rounded-lg flex items-center justify-center cursor-pointer hover:text-violet-400 transition-colors" style={{ color: "#4b4b6a" }}><Edit className="w-3 h-3" /></button>
                            <button className="w-7 h-7 gc rounded-lg flex items-center justify-center cursor-pointer hover:text-red-400 transition-colors" style={{ color: "#4b4b6a" }}><Trash2 className="w-3 h-3" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "media" && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-white font-semibold text-lg display">Media Library</h3>
                <button className="gbtn px-4 py-2 rounded-xl text-white text-sm font-semibold cursor-pointer flex items-center gap-1.5"><Upload className="w-3.5 h-3.5" /> Upload</button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {MEDIA_IMGS.map((src, i) => (
                  <div key={i} className="gc rounded-2xl overflow-hidden cursor-pointer group" style={{ transition: "all .25s" }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,58,237,.4)"} onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,.08)"}>
                    <div className="relative h-36 overflow-hidden" style={{ background: "#0d0d22" }}>
                      <img src={src} alt={`Media ${i}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center" style={{ background: "rgba(0,0,0,.5)" }}>
                        <div className="flex gap-2">
                          <button className="w-8 h-8 gc rounded-xl flex items-center justify-center text-white cursor-pointer"><Edit className="w-3.5 h-3.5" /></button>
                          <button className="w-8 h-8 gc rounded-xl flex items-center justify-center text-red-400 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                      </div>
                    </div>
                    <div className="p-2.5">
                      <div className="text-white text-xs font-medium truncate">project-image-{i + 1}.jpg</div>
                      <div className="text-[10px] mt-0.5" style={{ color: "#4b4b6a" }}>1.2 MB · JPG</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "seo" && (
            <div className="gc rounded-2xl p-8 max-w-2xl">
              <h3 className="text-white font-bold text-lg mb-6 display">SEO Settings</h3>
              <div className="space-y-5">
                {[
                  { l: "Site Title", v: "NeoVertexSolution — Engineering Intelligent Digital Experiences", t: "text" },
                  { l: "Meta Description", v: "Global Software Development & AI Technology Company. We build cutting-edge software, AI systems, and digital products.", t: "textarea" },
                  { l: "Keywords", v: "software development, AI, machine learning, web development, mobile apps, cloud, Nepal", t: "text" },
                  { l: "Canonical URL", v: "https://neovertex.io", t: "text" },
                  { l: "OG Image URL", v: "https://neovertex.io/og-image.png", t: "text" },
                ].map(({ l, v, t }) => (
                  <div key={l}>
                    <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">{l}</label>
                    {t === "textarea" ? (
                      <textarea defaultValue={v} rows={3} className="w-full px-4 py-3 rounded-xl text-white text-sm resize-none transition-all" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }} />
                    ) : (
                      <input type="text" defaultValue={v} className="w-full px-4 py-3 rounded-xl text-white text-sm transition-all" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }} />
                    )}
                  </div>
                ))}
                <button className="gbtn px-6 py-3 rounded-xl text-white font-semibold text-sm cursor-pointer">Save SEO Settings</button>
              </div>
            </div>
          )}

          {tab === "roles" && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-white font-semibold text-lg display">Roles & Permissions</h3>
                <button className="gbtn px-4 py-2 rounded-xl text-white text-sm font-semibold cursor-pointer flex items-center gap-1.5"><Plus className="w-3.5 h-3.5" /> New Role</button>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ROLES.map((r, i) => (
                  <div key={i} className="gc rounded-2xl p-5 hc cursor-default">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${r.color}18`, border: `1px solid ${r.color}30` }}>
                          <Lock className="w-4 h-4" style={{ color: r.color }} />
                        </div>
                        <div>
                          <div className="text-white font-semibold text-sm">{r.name}</div>
                          <div className="text-xs" style={{ color: "#4b4b6a" }}>{r.users} user{r.users !== 1 ? "s" : ""}</div>
                        </div>
                      </div>
                      <button className="w-7 h-7 gc rounded-lg flex items-center justify-center cursor-pointer hover:text-violet-400 transition-colors" style={{ color: "#4b4b6a" }}><Edit className="w-3 h-3" /></button>
                    </div>
                    <ul className="space-y-1.5">
                      {r.perms.map(p => (
                        <li key={p} className="flex items-center gap-2">
                          <Check className="w-3 h-3 shrink-0" style={{ color: r.color }} />
                          <span className="text-xs" style={{ color: "#8b8ba7" }}>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "settings" && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="gc rounded-2xl p-7">
                <h3 className="text-white font-bold text-base mb-5 display">General Settings</h3>
                <div className="space-y-4">
                  {[["Company Name","NeoVertexSolution"],["Tagline","Engineering Intelligent Digital Experiences"],["Website","https://neovertex.io"],["Support Email","support@neovertex.io"]].map(([l, v]) => (
                    <div key={l as string}>
                      <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">{l}</label>
                      <input type="text" defaultValue={v as string} className="w-full px-4 py-3 rounded-xl text-white text-sm transition-all" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }} />
                    </div>
                  ))}
                  <button className="gbtn px-5 py-2.5 rounded-xl text-white text-sm font-semibold cursor-pointer">Save Changes</button>
                </div>
              </div>
              <div className="gc rounded-2xl p-7">
                <h3 className="text-white font-bold text-base mb-5 display">Theme & Appearance</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-2">Primary Color</label>
                    <div className="flex gap-2">
                      {["#7c3aed","#2563eb","#0891b2","#059669","#d97706","#dc2626"].map(c => (
                        <button key={c} className="w-8 h-8 rounded-xl cursor-pointer transition-transform hover:scale-110" style={{ background: c, border: c === "#7c3aed" ? "2px solid white" : "2px solid transparent" }} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-2">Default Mode</label>
                    <div className="flex gap-2">
                      {["Dark Mode","Light Mode","System"].map(m => (
                        <button key={m} className={`px-3 py-2 rounded-xl text-xs font-medium cursor-pointer transition-all ${m === "Dark Mode" ? "gbtn text-white" : "gc text-slate-400 hover:text-white"}`}>{m}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-2">Border Radius</label>
                    <input type="range" min="0" max="24" defaultValue="12" className="w-full cursor-pointer" style={{ accentColor: "#7c3aed" }} />
                  </div>
                  <button className="gbtn px-5 py-2.5 rounded-xl text-white text-sm font-semibold cursor-pointer">Apply Theme</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
function AppContent() {
  const location = useLocation();
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  const toggleDark = () => {
    setDark(prev => {
      const next = !prev;
      if (next) document.documentElement.classList.add("dark");
      else document.documentElement.classList.remove("dark");
      return next;
    });
  };

  const isAdminRoute = location.pathname.startsWith("/admin");
  const isHomePage = location.pathname === "/";

  const go = (path: string) => {
    // Navigate function for compatibility with existing components
    window.location.href = path;
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: G }} />
      {!isAdminRoute && <Nav page={location.pathname.slice(1) || "home"} go={go} dark={dark} toggleDark={toggleDark} open={menuOpen} setOpen={setMenuOpen} />}
      <PageLoader active={!isAdminRoute && loading} />

      <main className={isAdminRoute ? "" : "pt-16"} style={{ overflowX: "hidden" }}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<HomePage go={go} />} />
          <Route path="/about" element={<AboutPage go={go} />} />
          <Route path="/services" element={<ServicesPage go={go} />} />
          <Route path="/tech" element={<TechPage go={go} />} />
          <Route path="/portfolio" element={<PortfolioPage go={go} />} />
          <Route path="/case-studies" element={<CaseStudiesPage go={go} />} />
          <Route path="/products" element={<ProductsPage go={go} />} />
          <Route path="/pricing" element={<PricingPage go={go} />} />
          <Route path="/team" element={<TeamPage go={go} />} />
          <Route path="/careers" element={<CareersPage go={go} />} />
          <Route path="/blog" element={<BlogPage go={go} />} />
          <Route path="/faq" element={<FAQPage go={go} />} />
          <Route path="/contact" element={<ContactPage go={go} />} />
          
          {/* Admin routes */}
          <Route path="/admin/login" element={
            <AdminAuthProvider>
              <AdminLoginPage />
            </AdminAuthProvider>
          } />
          
          {/* Protected admin routes with layout */}
          <Route path="/admin" element={
            <AdminAuthProvider>
              <AdminLayout />
            </AdminAuthProvider>
          }>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="clients" element={<AdminClientsPage />} />
            <Route path="projects" element={<AdminProjectsPage />} />
            <Route path="services" element={<AdminServicesPage />} />
            <Route path="blog" element={<AdminBlogPage />} />
            <Route path="orders" element={<AdminOrdersPage />} />
            <Route path="messages" element={<AdminMessagesPage />} />
            <Route path="team" element={<AdminTeamPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
            <Route path="profile" element={<AdminProfilePage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<HomePage go={go} />} />
        </Routes>
      </main>

      {!isAdminRoute && <Footer go={go} />}
    </>
  );
}

export default function App() {
  return (
    <AppContent />
  );
}

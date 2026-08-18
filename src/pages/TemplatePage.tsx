import React, { useState } from "react";
import {
  Search,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  ArrowUpRight,
  Filter,
  CheckCircle,
  Eye,
  SlidersHorizontal,
} from "lucide-react";

interface Template {
  id: string;
  title: string;
  category: "Dashboard" | "Landing Page" | "SaaS" | "E-commerce" | "Portfolio";
  description: string;
  image: string;
  isPro: boolean;
  pagesCount: number;
  tech: string[];
  demoUrl: string;
  githubUrl?: string;
}

const TEMPLATES: Template[] = [
  {
    id: "1",
    title: "Apex Analytics SaaS",
    category: "Dashboard",
    description: "Modern data analytics dashboard with chart primitives, dark/light modes, and metrics cards.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
    isPro: false,
    pagesCount: 8,
    tech: ["Next.js 15", "Tailwind CSS", "EaseUI", "Recharts"],
    demoUrl: "https://apex-demo.easeui.dev",
    githubUrl: "https://github.com/easeui/apex-dashboard",
  },
  {
    id: "2",
    title: "Nova AI Studio",
    category: "Landing Page",
    description: "High-converting marketing landing page with interactive bento grids, pricing cards, and animations.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80",
    isPro: false,
    pagesCount: 5,
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    demoUrl: "https://nova-demo.easeui.dev",
    githubUrl: "https://github.com/easeui/nova-landing",
  },
  {
    id: "3",
    title: "Aura Commerce Storefront",
    category: "E-commerce",
    description: "Minimalist fashion and electronics store with cart drawer, checkout flows, and product filters.",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&auto=format&fit=crop&q=80",
    isPro: true,
    pagesCount: 12,
    tech: ["Next.js App Router", "Tailwind CSS", "Stripe Ready"],
    demoUrl: "https://aura-demo.easeui.dev",
  },
  {
    id: "4",
    title: "Folio Minimalist Creator",
    category: "Portfolio",
    description: "Clean portfolio template tailored for software engineers, UX designers, and digital builders.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80",
    isPro: false,
    pagesCount: 4,
    tech: ["React 19", "Vite", "TypeScript", "EaseUI"],
    demoUrl: "https://folio-demo.easeui.dev",
    githubUrl: "https://github.com/easeui/folio-template",
  },
  {
    id: "5",
    title: "Krypton Enterprise Hub",
    category: "SaaS",
    description: "Full multi-tenant client portal complete with billing management, team invites, and audit logs.",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&auto=format&fit=crop&q=80",
    isPro: true,
    pagesCount: 16,
    tech: ["Next.js", "Tailwind", "Radix UI", "EaseUI"],
    demoUrl: "https://krypton-demo.easeui.dev",
  },
  {
    id: "6",
    title: "Lumina Mobile Landing",
    category: "Landing Page",
    description: "App showcase landing page with floating mockup previews, testimonial carousels, and FAQ accordion.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format&fit=crop&q=80",
    isPro: false,
    pagesCount: 3,
    tech: ["Tailwind CSS", "TypeScript", "EaseUI"],
    demoUrl: "https://lumina-demo.easeui.dev",
    githubUrl: "https://github.com/easeui/lumina-app",
  },
];

const CATEGORIES = ["All", "Dashboard", "Landing Page", "SaaS", "E-commerce", "Portfolio"] as const;

export default function TemplatePage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterType, setFilterType] = useState<"all" | "free" | "pro">("all");

  const filteredTemplates = TEMPLATES.filter((template) => {
    const matchesCategory =
      activeCategory === "All" || template.category === activeCategory;
    const matchesSearch =
      template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.tech.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFilter =
      filterType === "all" ||
      (filterType === "free" && !template.isPro) ||
      (filterType === "pro" && template.isPro);

    return matchesCategory && matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen w-full overflow-x-hidden  text-zinc-900 font-sans selection:bg-violet-100 selection:text-violet-900">
      {/* Background Dot Grid */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* 1. Header & Hero Section */}
      <section className="relative pt-20 pb-12 px-6 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-50 border border-violet-200/80 text-xs font-medium text-violet-700 mb-6 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-violet-600" />
          <span>Production-Ready Pre-built Layouts</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight  leading-[1.15] mb-4">
          Ship fast with{" "}
          <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
            EaseUI Templates
          </span>
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 max-w-2xl mx-auto leading-relaxed">
          Carefully structured, responsive website and application templates built on standard Tailwind CSS, Next.js, and TypeScript.
        </p>
      </section>

      {/* 2. Filter & Controls Bar */}
      <section className="max-w-7xl mx-auto px-6 mb-10">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-3 rounded-2xl bg-zinc-50 border border-zinc-200/90 shadow-2xs">
          {/* Category Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  activeCategory === category
                    ? "bg-white text-zinc-950 shadow-sm border border-zinc-200"
                    : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search & Pricing Filter */}
          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search templates or tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white border border-zinc-200 text-xs text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-violet-500 transition-colors shadow-2xs"
              />
            </div>

            {/* Free vs Pro Segment */}
            <div className="flex items-center p-0.5 rounded-xl bg-zinc-200/60 text-xs font-medium">
              <button
                onClick={() => setFilterType("all")}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  filterType === "all" ? "bg-white text-zinc-900 shadow-2xs" : "text-zinc-600"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterType("free")}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  filterType === "free" ? "bg-white text-zinc-900 shadow-2xs" : "text-zinc-600"
                }`}
              >
                Free
              </button>
              <button
                onClick={() => setFilterType("pro")}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  filterType === "pro" ? "bg-white text-violet-700 shadow-2xs" : "text-zinc-600"
                }`}
              >
                Pro
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Templates Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        {filteredTemplates.length === 0 ? (
          <div className="text-center py-20 bg-zinc-50 rounded-3xl border border-dashed border-zinc-300">
            <Layers className="w-10 h-10 text-zinc-400 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-zinc-900">No templates found</h3>
            <p className="text-xs text-zinc-500 mt-1">Try adjusting your search query or filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className="group rounded-2xl bg-white border border-zinc-200 overflow-hidden hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-200/50 transition-all duration-300 flex flex-col"
              >
                {/* Preview Image with Action Overlay */}
                <div className="relative aspect-[16/10] bg-zinc-100 overflow-hidden border-b border-zinc-100">
                  <img
                    src={template.image}
                    alt={template.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Badge: Pro / Free */}
                  <div className="absolute top-3 left-3">
                    {template.isPro ? (
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-violet-600 text-white shadow-md">
                        Pro
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-zinc-900/90 text-white shadow-md backdrop-blur-xs">
                        Free & OSS
                      </span>
                    )}
                  </div>

                  {/* Hover Buttons */}
                  <div className="absolute inset-0 bg-zinc-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-xs">
                    <a
                      href={template.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-zinc-900 text-xs font-semibold hover:bg-zinc-100 transition-colors shadow-lg"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Live Preview</span>
                    </a>
                    {template.githubUrl && (
                      <a
                        href={template.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl bg-zinc-900/90 text-white hover:bg-zinc-900 transition-colors shadow-lg"
                        aria-label="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
                      <span className="font-medium text-violet-600 bg-violet-50 px-2 py-0.5 rounded border border-violet-100">
                        {template.category}
                      </span>
                      <span>{template.pagesCount} Pages</span>
                    </div>

                    <h3 className="text-base font-bold text-zinc-950 group-hover:text-violet-600 transition-colors">
                      {template.title}
                    </h3>
                    <p className="text-xs text-zinc-600 mt-1.5 line-clamp-2 leading-relaxed">
                      {template.description}
                    </p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="mt-5 pt-4 border-t border-zinc-100 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {template.tech.slice(0, 3).map((item, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded text-[10px] font-mono text-zinc-500 bg-zinc-100"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <a
                      href={template.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1 rounded-md text-zinc-400 hover:text-violet-600 transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Request / Custom Template Banner */}
      <section className="max-w-5xl mx-auto px-6 mb-20">
        <div className="rounded-2xl bg-zinc-50 border border-zinc-200/90 p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xs">
          <div>
            <h3 className="text-lg font-bold text-zinc-950">Looking for a specific template?</h3>
            <p className="text-xs sm:text-sm text-zinc-600 mt-1">
              Suggest new layouts or request a custom component pack for your company.
            </p>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 px-5 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold transition-colors shadow-sm"
          >
            Request a Template
          </a>
        </div>
      </section>
    </div>
  );
}
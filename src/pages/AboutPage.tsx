import React from "react";
import {
  Sparkles,
  Heart,
  Users,
  Code2,
  Cpu,
  Layers,
  Github,
  ArrowRight,
  CheckCircle2,
  Globe2,
  Terminal,
} from "lucide-react";
import { useNavigate } from "react-router";

export default function AboutPage() {
    const navigate = useNavigate()
  const principles = [
    {
      icon: <Sparkles className="w-5 h-5 text-violet-600" />,
      title: "Obsessive Craftsmanship",
      description:
        "Every border radius, focus ring, and micro-transition is tuned for visual balance and seamless user interactions.",
    },
    {
      icon: <Code2 className="w-5 h-5 text-indigo-600" />,
      title: "Strict Type Safety",
      description:
        "Engineered from the ground up in TypeScript with full variant autocomplete, strict prop checking, and zero generic boilerplate.",
    },
    {
      icon: <Cpu className="w-5 h-5 text-blue-600" />,
      title: "Zero Runtime Overhead",
      description:
        "EaseUI components compiles into direct Tailwind classes. No heavy runtime styling engine, no extra JavaScript weight in your bundle.",
    },
    {
      icon: <Layers className="w-5 h-5 text-emerald-600" />,
      title: "WAI-ARIA Accessibility",
      description:
        "Keyboard navigation, screen-reader landmarks, and focus management are built in as baseline requirements, not afterthoughts.",
    },
  ];

  const milestones = [
    {
      version: "v0.1.0",
      date: "Q1 2025",
      title: "The Genesis",
      description: "Started as an internal set of reusable Tailwind utilities and unstyled buttons for internal client dashboards.",
    },
    {
      version: "v0.5.0",
      date: "Q3 2025",
      title: "TypeScript Overhaul",
      description: "Migrated to full type-safe compound components and published the initial public package on npm.",
    },
    {
      version: "v1.0.0",
      date: "Q2 2026",
      title: "The EaseUI Release",
      description: "Over 45 production-ready components, complete documentation, CVA-powered variants, and community themes.",
    },
  ];

  const team = [
    {
      name: "Alex Rivera",
      role: "Founder & Lead Architect",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      github: "https://github.com",
    },
    {
      name: "Siddharth Verma",
      role: "Design Systems & Accessibility",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      github: "https://github.com",
    },
    {
      name: "Elena Rostova",
      role: "Core Maintainer & Docs",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
      github: "https://github.com",
    },
  ];

  return (
    <div className="min-h-screen w-full overflow-x-hidden  dark:text-white dark:bg-white font-sans selection:bg-violet-100 selection:text-violet-900">
      {/* Background Dot Pattern */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* 1. Hero / Mission Statement */}
      <section className="relative pt-24 pb-16 px-6 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-50 border border-violet-200/80 text-xs font-medium text-violet-700 mb-6 shadow-2xs">
          <Heart className="w-3.5 h-3.5 text-violet-600 fill-violet-600" />
          <span>The philosophy behind EaseUI</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight dark:text-white leading-[1.15] mb-6">
          Building the UI primitives we{" "}
          <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
            always wished existed
          </span>
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 max-w-3xl mx-auto leading-relaxed">
          Modern UI development often forces a painful compromise: spend dozens of hours reinventing basic inputs and modal overlays, or import bloated component libraries that fight your custom styles. EaseUI is engineered to eliminate that friction.
        </p>
      </section>

      {/* 2. Stats Bar */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl dark:bg-gray-500 border border-zinc-200/90 shadow-2xs">
          <div className="text-center p-4 border-r border-zinc-200 last:border-0 md:last:border-0">
            <span className="block text-3xl font-extrabold ">45+</span>
            <span className="text-xs font-medium mt-1">Components & Blocks</span>
          </div>
          <div className="text-center p-4 md:border-r border-zinc-200">
            <span className="block text-3xl font-extrabold ">0kb</span>
            <span className="text-xs font-medium  mt-1">Runtime Overhead</span>
          </div>
          <div className="text-center p-4 border-r border-zinc-200 last:border-0">
            <span className="block text-3xl font-extrabold ">100%</span>
            <span className="text-xs font-medium  mt-1">TypeScript Coverage</span>
          </div>
          <div className="text-center p-4">
            <span className="block text-3xl font-extrabold ">MIT</span>
            <span className="text-xs font-medium  mt-1">Free & Open Source</span>
          </div>
        </div>
      </section>

      {/* 3. Core Principles */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight ">
            What makes EaseUI different
          </h2>
          <p className="text-sm  mt-2">
            Engineered with a strong point of view on developer ergonomics and design systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {principles.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl  border border-zinc-200 hover:border-zinc-300 hover:shadow-md transition-all flex gap-4"
            >
              <div className="h-10 w-10 shrink-0 rounded-xl border border-zinc-200 flex items-center justify-center">
                {item.icon}
              </div>
              <div>
                <h3 className="text-base font-semibold  mb-1">{item.title}</h3>
                <p className="text-sm  leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. The Journey / Milestones */}
      <section className="max-w-4xl mx-auto px-6 mb-24">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">The Journey</h2>
          <p className="text-sm text-zinc-600 mt-2">From a personal utility script to an open-source library.</p>
        </div>

        <div className="relative border-l-2 border-zinc-200 ml-4 sm:ml-8 space-y-10 pl-6 sm:pl-8">
          {milestones.map((milestone, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Bullet */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1 h-4 w-4 rounded-full bg-white border-2 border-violet-600 group-hover:bg-violet-600 transition-colors" />

              <div className="flex flex-wrap items-center gap-3 mb-1">
                <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-violet-50 text-violet-700 border border-violet-200">
                  {milestone.version}
                </span>
                <span className="text-xs font-medium text-zinc-400">{milestone.date}</span>
              </div>
              <h3 className="text-base font-semibold text-zinc-900 mt-1">{milestone.title}</h3>
              <p className="text-sm text-zinc-600 mt-1 leading-relaxed">{milestone.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Core Maintainers */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight ">
            Backed by creators & builders
          </h2>
          <p className="text-sm text-zinc-600 mt-2">
            Maintained by engineers passionate about open source and great UI design.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {team.map((member, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-zinc-200 text-center flex flex-col items-center hover:shadow-md transition-shadow"
            >
              <img
                src={member.avatar}
                alt={member.name}
                className="w-16 h-16 rounded-full object-cover border border-zinc-200 mb-4 shadow-2xs"
              />
              <h3 className="text-base font-semibold ">{member.name}</h3>
              <span className="text-xs text-zinc-500 mb-4">{member.role}</span>
              <a
                href={member.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-zinc-600 hover:text-zinc-950 transition-colors font-medium"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Open Source CTA */}
      <section className="max-w-5xl mx-auto px-6 mb-20">
        <div className="rounded-3xl bg-zinc-950 text-white p-8 sm:p-12 text-center relative overflow-hidden shadow-xl">
          <div className="max-w-xl mx-auto relative z-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">
              Help shape the future of EaseUI
            </h2>
            <p className="text-sm text-zinc-400 mb-8 leading-relaxed">
              EaseUI is 100% open-source and free forever under the MIT license. Whether reporting a bug, proposing a variant, or building an accessible component, your input is welcome.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://github.com/Shahzaib-Ali-Malik/Task-Manager"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-all shadow-md"
              >
                <Github className="w-4 h-4" />
                <span>Contribute on GitHub</span>
              </a>

              <a
                onClick={()=>navigate('/components')}
                href="#docs"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-sm font-semibold transition-all"
              >
                <span >Read Documentation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
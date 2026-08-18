import React, { useEffect, useState } from "react";
import {
  Copy,
  Check,
  ArrowRight,
  Terminal,
  Code2,
  Zap,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/Store";
import { useNavigate } from "react-router";

export default function EaseUiHomePage() {
  const navigate = useNavigate()
  const {mode} = useSelector((state: RootState) => state.theme);
  let [homeTheme , setHomeTheme] = useState<"light" | "dark">("light")

  useEffect(()=>{
    setHomeTheme(mode)
  },[mode])

  const isDark = homeTheme === "dark";


  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"button" | "card" | "modal">("button");

  const copyCommand = () => {
    navigator.clipboard.writeText("npm i easeui");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
     className={`min-h-screen w-full overflow-x-hidden ${isDark ? "bg-[#18181b] text-white" : "bg-white text-zinc-900"} dark:bg-zinc-950 dark:text-zinc-100 font-sans selection:bg-violet-100 dark:selection:bg-violet-900 selection:text-violet-900 dark:selection:text-violet-100 relative transition-colors duration-300`}>
      {/* Background Dot Pattern & Soft Gradient */}
      <div 
        className="absolute inset-0 -z-10 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" 
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-gradient-to-b from-violet-100/70 via-indigo-50/40 to-transparent dark:from-violet-950/40 dark:via-indigo-950/20 blur-3xl pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-6 max-w-5xl mx-auto text-center">
        
        {/* Release Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200/80 dark:border-violet-800/60 text-xs font-medium text-violet-700 dark:text-violet-300 mb-8 shadow-xs">
          <span className="flex h-2 w-2 rounded-full bg-violet-600 dark:bg-violet-400 animate-pulse" />
          <span>EaseUI v1.0 is now live for Tailwind CSS & TypeScript</span>
          <ChevronRight className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
        </div>

        {/* Headline */}
        <h1 className={`text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.15] mb-6  `}>
          Effortless UI components for{" "}
          <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 dark:from-violet-400 dark:via-indigo-300 dark:to-blue-400 bg-clip-text text-transparent">
            modern web apps
          </span>
        </h1>

        {/* Subhead */}
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Fully typed, accessible, and copy-paste ready Tailwind CSS components designed to help you ship polished products 10x faster.
        </p>

        {/* Actions & Install Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
          onClick={()=>navigate('/components')}
            href="#components"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition-all shadow-md shadow-violet-500/20 hover:shadow-lg hover:shadow-violet-500/30"
          >
            <span>Explore Components</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* Quick Copy Command */}
          <div className="w-full sm:w-auto flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 font-mono text-sm shadow-xs group hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              <span>npm i easeui</span>
            </div>
            <button
              onClick={copyCommand}
              aria-label="Copy install command"
              className="p-1.5 rounded-md hover:bg-zinc-200/70 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Interactive Code & Component Preview */}
        <div className="w-full rounded-2xl  dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 p-4 shadow-xl shadow-zinc-200/60 dark:shadow-none transition-colors">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-emerald-400" />
              <span className="text-xs text-zinc-400 dark:text-zinc-500 font-mono ml-2">PreviewPlayground.tsx</span>
            </div>
            <div className="flex gap-1.5 bg-zinc-100 dark:bg-zinc-800/80 p-1 rounded-lg border border-zinc-200/60 dark:border-zinc-700">
              {(["button", "card", "modal"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1 rounded-md text-xs font-medium capitalize transition-all ${
                    activeTab === tab
                      ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-xs"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Visual Output */}
            <div className="min-h-[260px] rounded-xl bg-zinc-50/70 dark:bg-zinc-950/70 border border-zinc-200/70 dark:border-zinc-800/80 flex items-center justify-center p-6 relative overflow-hidden">
              {activeTab === "button" && (
                <div className="flex flex-wrap gap-3 items-center justify-center">
                  <button className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium shadow-md shadow-violet-500/20 transition-all">
                    Primary Action
                  </button>
                  <button className="px-5 py-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-750 text-zinc-800 dark:text-zinc-100 text-sm font-medium shadow-xs transition-all">
                    Secondary Outline
                  </button>
                </div>
              )}
              {activeTab === "card" && (
                <div className="max-w-xs w-full p-5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-md text-left">
                  <div className="h-2 w-12 rounded bg-violet-600 mb-3" />
                  <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Elevated Card</h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Refined borders with responsive subtle drop-shadows.</p>
                </div>
              )}
              {activeTab === "modal" && (
                <div className="p-5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl max-w-xs w-full text-left">
                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-200/60 dark:border-emerald-800/60 uppercase tracking-wider">Ready</span>
                  <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mt-2">Publish Changes</h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 mb-4">Deploy your component update to production.</p>
                  <div className="flex justify-end gap-2">
                    <button className="px-3 py-1 text-xs rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800">Cancel</button>
                    <button className="px-3 py-1 text-xs rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200">Confirm</button>
                  </div>
                </div>
              )}
            </div>

            {/* Code Snippet */}
            <div className="rounded-xl bg-zinc-950 dark:bg-black/80 border border-zinc-800 p-4 text-left font-mono text-xs overflow-x-auto text-zinc-200 flex flex-col justify-center shadow-inner">
              <span className="text-zinc-500">// TypeScript-ready component import</span>
              <span className="text-violet-300 mt-1">
                import <span className="text-white">{"{ Button, Card }"}</span> from <span className="text-emerald-300">&quot;easeui&quot;</span>;
              </span>
              <div className="mt-4 text-zinc-400">
                <p>&lt;<span className="text-cyan-400">Button</span> variant=<span className="text-emerald-300">&quot;primary&quot;</span> size=<span className="text-emerald-300">&quot;md&quot;</span>&gt;</p>
                <p className="ml-4 text-white">Explore Component</p>
                <p>&lt;/<span className="text-cyan-400">Button</span>&gt;</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Highlights */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-zinc-200 dark:border-zinc-800 transition-colors">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight  ">
            Engineered for developers who care about detail
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-3">
            Zero runtime lock-in. Lightweight footprint. Standard Tailwind CSS classes and complete TypeScript autocomplete.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="p-6 rounded-2xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-md transition-all">
            <div className="h-10 w-10 rounded-xl  dark:bg-violet-950/50 border border-violet-100 dark:border-violet-900/50 flex items-center justify-center text-violet-600 dark:text-violet-400 mb-4">
              <Code2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold  dark:text-white mb-2">100% Strict TypeScript</h3>
            <p className="text-sm  dark:text-zinc-400 leading-relaxed">
              Prop types, variants, and compound components exported with full type safety and IDE autocomplete.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-2xl  dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-md transition-all">
            <div className="h-10 w-10 rounded-xl  dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold  dark:text-white mb-2">Tailwind Native</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Customizable through plain `className` strings, extending your existing Tailwind configuration effortlessly.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-2xl  dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-md transition-all">
            <div className="h-10 w-10 rounded-xl  dark:bg-emerald-950/50 border border-emerald-100 dark:border-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold  dark:text-white mb-2">Accessible Primitives</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              WAI-ARIA standard compliant out of the box with keyboard navigation and focus management.
            </p>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800  dark:bg-zinc-950/50 py-10 px-6 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <div>
            <span>© {new Date().getFullYear()} EaseUI. Built with React & Tailwind CSS.</span>
          </div>
          <div className="flex items-center gap-6">
            <a onClick={()=>navigate('/components/button')} className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">Documentation</a>
            <a href="https://github.com/Shahzaib-Ali-Malik/Task-Manager" className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">GitHub</a>
            <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">Twitter / X</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
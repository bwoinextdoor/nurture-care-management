"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronLeft, ChevronRight, LogOut, Menu, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useRef } from "react";
import { FallingLeaves } from "@/components/falling-leaves";
import { primaryNavigation } from "@/lib/navigation";
import { getLondonDate, getLondonGreeting } from "@/lib/london-time";
import { cn } from "@/lib/utils";

const navigationGroups = [
  { label: "Overview", hrefs: ["/dashboard", "/patients", "/daily-logs", "/safeguarding", "/medication"] },
  { label: "Team", hrefs: ["/huddles", "/handovers", "/activities", "/tasks", "/care-manual"] },
  { label: "Insight", hrefs: ["/notifications", "/analytics", "/search", "/administration"] },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [burstSignal, setBurstSignal] = useState(0);
  const [wobble, setWobble] = useState(0);
  const [salutation, setSalutation] = useState("Hello");
  const [displayDate, setDisplayDate] = useState("Europe/London");
  const logoButtonRef = useRef<HTMLButtonElement>(null);
  const isDashboard = pathname === "/dashboard";

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setSalutation(getLondonGreeting(now));
      setDisplayDate(getLondonDate(now));
    };
    updateTime();
    const timer = window.setInterval(updateTime, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const navigation = (
    <nav aria-label="Main navigation" className="space-y-6 px-3 py-6">
      {navigationGroups.map((group) => (
        <div key={group.label}>
          <p className={cn("mb-2 px-3 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#8fb0c8]", collapsed && "lg:sr-only")}>{group.label}</p>
          <div className="space-y-1">
            {group.hrefs.map((href) => {
              const item = primaryNavigation.find((candidate) => candidate.href === href);
              if (!item) return null;
              const { label, icon: Icon } = item;
              const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));
              return (
                <Link key={href} href={href} onClick={() => setMobileOpen(false)} aria-current={active ? "page" : undefined} title={collapsed ? label : undefined} className={cn("flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-semibold transition-colors", active ? "bg-[#8dc63f] text-[#14300a]" : "text-[#dce8f1] hover:bg-white/10 hover:text-white", collapsed && "lg:justify-center lg:px-2")}>
                  <Icon className="size-[18px] shrink-0" aria-hidden="true" />
                  <span className={cn(collapsed && "lg:sr-only")}>{label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#eef2f6]">
      {mobileOpen && <button className="fixed inset-0 z-40 bg-slate-950/55 lg:hidden" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={cn("fixed inset-y-0 left-0 z-50 flex w-64 -translate-x-full flex-col bg-[#173a54] transition-[width,transform] duration-200 lg:translate-x-0", mobileOpen && "translate-x-0", collapsed && "lg:w-20")}>
        <div className="px-4 pt-5">
          <button ref={logoButtonRef} type="button" aria-label="Nurture Health & Care – click to shake the tree" title="Nurture Health & Care – click to shake the tree" className="w-full rounded-2xl focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#8bc34a]" onClick={() => { setBurstSignal((value) => value + 1); setWobble((value) => value + 1); }}>
            <span key={wobble} className={cn("flex h-24 items-center justify-center overflow-hidden rounded-2xl bg-white px-4 shadow-sm", wobble > 0 && (wobble % 2 ? "logo-tree-wobble-a" : "logo-tree-wobble-b"))}>
              <Image src="/branding/nurture-logo.png" alt="" width={184} height={104} priority className={cn("h-20 w-full object-contain", collapsed && "lg:w-12 lg:max-w-none lg:object-cover lg:object-left")} />
            </span>
          </button>
          <p className={cn("mt-2 text-center text-xs text-[#a9bacf]", collapsed && "lg:sr-only")}>Click the logo to shake the tree</p>
          <button onClick={() => setMobileOpen(false)} className="absolute right-2 top-2 rounded-lg p-2 text-white hover:bg-white/10 lg:hidden" aria-label="Close navigation"><X aria-hidden="true" /></button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">{navigation}</div>
        <button className="hidden min-h-12 items-center justify-center gap-2 border-t border-white/10 text-sm font-semibold text-[#dce8f1] hover:bg-white/10 lg:flex" onClick={() => setCollapsed((value) => !value)} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}>
          {collapsed ? <ChevronRight aria-hidden="true" /> : <><ChevronLeft aria-hidden="true" /><span>Collapse</span></>}
        </button>
      </aside>

      <div className={cn("transition-[padding] duration-200 lg:pl-64", collapsed && "lg:pl-20")}>
        <header className={cn("px-4 sm:px-6 lg:px-8", isDashboard ? "pt-7" : "sticky top-0 z-30 border-b bg-[#eef2f6]/95 py-4 backdrop-blur")}>
          <div className="mx-auto flex max-w-[1480px] flex-wrap items-center gap-5">
            <button onClick={() => setMobileOpen(true)} className="rounded-lg p-2 text-[#173a54] hover:bg-white lg:hidden" aria-label="Open navigation"><Menu aria-hidden="true" /></button>
            {isDashboard && (
              <div className="min-w-[280px] flex-1">
                <p className="text-sm font-bold text-[#5a6b78]">{displayDate}</p>
                <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-[#173a54] sm:text-4xl">{salutation}, Joel</h1>
                <p className="mt-3 text-sm text-[#5a6b78] sm:text-base">An overview of today’s care responsibilities. All information shown is synthetic demonstration data.</p>
              </div>
            )}
            <div className={cn("ml-auto flex items-center gap-3", isDashboard && "self-start pt-3")}>
              <form action="/search" className="relative hidden w-72 xl:block">
                <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#5a6b78]" aria-hidden="true" />
                <input name="q" type="search" aria-label="Search care records" placeholder="Search care records" className="h-12 w-full rounded-xl border border-white bg-white pl-11 pr-4 text-sm shadow-sm placeholder:text-[#5a6b78]" />
              </form>
              <Link href="/notifications" aria-label="Notifications" className="grid size-12 place-items-center rounded-xl bg-white text-[#173a54] shadow-sm hover:bg-[#e4eef7]"><Bell className="size-5" aria-hidden="true" /></Link>
              <div className="hidden items-center gap-3 rounded-xl bg-white p-2 pr-4 shadow-sm sm:flex">
                <span className="grid size-10 place-items-center rounded-lg bg-[#173a54] text-sm font-extrabold text-white" aria-hidden="true">JD</span>
                <div><p className="text-sm font-extrabold text-[#14232f]">Joel Developer</p><p className="text-xs text-[#5a6b78]">Developer · Demo</p></div>
              </div>
              <Link href="/login" aria-label="Sign out" title="Sign out" className="flex min-h-12 items-center gap-2 rounded-xl bg-white px-3 text-sm font-extrabold text-[#173a54] shadow-sm hover:bg-[#e4eef7]"><LogOut className="size-5" aria-hidden="true" /><span className="hidden xl:inline">Sign out</span></Link>
            </div>
          </div>
        </header>
        <main id="main-content" className={cn("p-4 sm:p-6 lg:p-8", isDashboard && "pt-6 sm:pt-7 lg:pt-7")}>{children}</main>
      </div>
      <FallingLeaves logoRef={logoButtonRef} burstSignal={burstSignal} />
    </div>
  );
}

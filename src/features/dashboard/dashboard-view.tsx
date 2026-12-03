import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { dashboardData } from "./data";

const statStyles = ["bg-[#173a54]", "bg-[#2e7cb8]", "bg-[#4c7d17]", "bg-[#b94a12]"];
const statLinks = ["/tasks", "/daily-logs", "/activities", "/tasks"];
const scheduleStyles = ["border-[#2e7cb8] text-[#2e7cb8]", "border-[#8dc63f] text-[#4c7d17]", "border-[#8b6bd1] text-[#6248b0]"];

export function DashboardView() {
  return (
    <div className="mx-auto max-w-[1480px] space-y-6">
      <section aria-label="Today’s overview" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardData.stats.map((stat, index) => (
          <Link key={stat.label} href={statLinks[index]} className={`group min-h-44 rounded-2xl p-6 text-white shadow-sm transition-transform hover:-translate-y-0.5 ${statStyles[index]}`}>
            <p className="text-base font-bold text-white/85">{stat.label}</p>
            <p className="mt-4 text-5xl font-extrabold tracking-[-0.04em]">{stat.value}</p>
            <p className="mt-5 text-sm font-bold text-white">{index === 0 && <span className="mr-2 inline-block size-2.5 rounded-full bg-[#ffd2ab]" />}{stat.note}</p>
          </Link>
        ))}
      </section>

      <div className="grid items-start gap-6 xl:grid-cols-[1.03fr_1fr]">
        <div className="space-y-6">
          <section className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm sm:flex-row sm:items-center">
            <Image src="/branding/saphiah-mensah.png" alt="Saphiah Mensah" width={56} height={56} className="size-14 shrink-0 rounded-xl object-cover object-top" />
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2"><h2 className="text-xl font-extrabold text-[#14232f]">Saphiah Mensah</h2><span className="rounded-md bg-[#e4eef7] px-2.5 py-1 text-[11px] font-extrabold uppercase text-[#173a54]">Synthetic patient</span></div>
              <p className="mt-1 text-sm text-[#5a6b78]">Review Saphiah’s care overview and today’s workflow.</p>
            </div>
            <Link href="/patients/mock-patient-001" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#173a54] px-5 text-sm font-extrabold text-white hover:bg-[#214d6c]">Open workflow</Link>
          </section>

          <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="flex items-center justify-between gap-4 bg-[#fff0e3] px-6 py-5">
              <div><h2 className="text-xl font-extrabold text-[#7a3a0c]">Your next tasks</h2><p className="text-sm text-[#8d552d]">Prioritised by due time</p></div>
              <Link href="/tasks" className="flex items-center gap-1 text-sm font-extrabold text-[#7a3a0c]">View all <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
            <ul className="divide-y divide-[#eef2f6] px-6">
              {dashboardData.tasks.map((task) => (
                <li key={task.title} className="grid grid-cols-[58px_1fr_auto] items-center gap-4 py-5">
                  <span className={task.priority === "High" ? "text-sm font-extrabold text-[#b94a12]" : "text-sm font-extrabold text-[#5a6b78]"}>{task.due.replace("Due ", "")}</span>
                  <div className="min-w-0"><p className="font-extrabold text-[#14232f]">{task.title}</p><p className="mt-1 text-sm text-[#5a6b78]">{task.context}</p></div>
                  <span className={task.priority === "High" ? "rounded-lg bg-[#ffe1d1] px-3 py-1 text-xs font-extrabold text-[#9b3d0c]" : "rounded-lg bg-[#eef2f6] px-3 py-1 text-xs font-extrabold text-[#455663]"}>{task.priority}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-6">
          <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="bg-[#e4eef7] px-6 py-5"><h2 className="text-xl font-extrabold text-[#173a54]">Today’s schedule</h2><p className="text-sm text-[#5a6b78]">Europe/London</p></div>
            <ul className="space-y-4 px-6 pt-5">
              {dashboardData.schedule.map((item, index) => (
                <li key={item.time} className={`border-l-4 pl-4 ${scheduleStyles[index]}`}>
                  <p className="text-xs font-extrabold">{item.time}</p><p className="mt-0.5 font-extrabold text-[#14232f]">{item.title}</p><p className="text-sm text-[#5a6b78]">{item.meta}</p>
                </li>
              ))}
            </ul>
            <div className="m-6 flex items-center gap-2 rounded-xl bg-[#eaf5dc] px-4 py-3 text-sm text-[#4c7d17]"><CheckCircle2 className="size-4 shrink-0" aria-hidden="true" /><strong>Morning checks complete</strong><span>· 08:42 by the on-duty team</span></div>
          </section>

          <section className="rounded-2xl bg-[#8dc63f] p-7 text-[#14300a] shadow-sm">
            <p className="text-xs font-extrabold uppercase tracking-[0.12em]">Starts at 09:30</p>
            <h2 className="mt-4 text-2xl font-extrabold">Daily huddle</h2>
            <p className="mt-3 max-w-xl text-sm leading-6">Review presentation, safeguarding, medication, activities, appointments and responsibilities.</p>
            <Link href="/huddles" className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-[#14300a] px-5 text-sm font-extrabold text-white hover:bg-[#1f4314]">Open huddles</Link>
          </section>
        </div>
      </div>
    </div>
  );
}

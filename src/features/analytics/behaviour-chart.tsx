"use client";

import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { dailyLogs } from "@/features/care-records/mock-data";

const data = dailyLogs.map((log) => ({ date: log.displayDate.replace(" 2026", ""), wellbeing: log.moodScore, incident: log.incident ? 1 : 0, safeguarding: log.id === "DL-205" || log.id === "DL-210" ? 1 : 0 }));

export function BehaviourCharts() {
  return <div className="grid gap-6 xl:grid-cols-2"><ChartFrame title="Recorded presentation trend" description="Daily observational score: 1 distressed, 5 content."><ResponsiveContainer width="100%" height="100%"><LineChart data={data} margin={{ top: 10, right: 15, left: -25, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="date" tick={{fontSize:11}} interval={1}/><YAxis domain={[1,5]} ticks={[1,2,3,4,5]}/><Tooltip/><ReferenceLine y={3} stroke="#aebcc5" strokeDasharray="4 4"/><Line type="monotone" dataKey="wellbeing" name="Presentation score" stroke="#295672" strokeWidth={3} dot={{ fill: "#295672" }}/></LineChart></ResponsiveContainer></ChartFrame><ChartFrame title="Recorded incident days" description="Counts identify dates for review; they do not establish causation."><ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 10, right: 15, left: -25, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="date" tick={{fontSize:11}} interval={1}/><YAxis allowDecimals={false}/><Tooltip/><Legend/><Bar dataKey="incident" name="Any incident" fill="#df8a3e"/><Bar dataKey="safeguarding" name="Safeguarding" fill="#b42318"/></BarChart></ResponsiveContainer></ChartFrame></div>;
}

function ChartFrame({ title, description, children }: { title: string; description: string; children: React.ReactNode }) { return <section className="rounded-xl border bg-white p-5 shadow-sm"><h2 className="font-semibold">{title}</h2><p className="mb-4 text-sm text-muted-foreground">{description}</p><div className="h-72">{children}</div></section>; }

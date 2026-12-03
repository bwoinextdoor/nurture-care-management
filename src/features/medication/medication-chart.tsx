"use client";

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { medicationChartData } from "@/features/care-records/mock-data";

export function MedicationChart() {
  return <div className="h-72 w-full" aria-label="Fourteen-day medication administration chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={medicationChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="date" tick={{ fontSize: 11 }} interval={1}/><YAxis allowDecimals={false}/><Tooltip/><Legend/><Bar dataKey="clozapine" name="Clozapine" fill="#295672" radius={[3,3,0,0]}/><Bar dataKey="risperidone" name="Risperidone" fill="#98b963" radius={[3,3,0,0]}/><Bar dataKey="prn" name="PRN" fill="#df8a3e" radius={[3,3,0,0]}/></BarChart></ResponsiveContainer></div>;
}

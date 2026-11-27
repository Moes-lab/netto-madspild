"use client";
// Graferne tegnes i browseren med Recharts. Data kommer færdigberegnet fra serveren.
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, Cell, LabelList,
} from "recharts";
import type { DashboardData } from "@/lib/data";

const BUTIK_FARVER = ["#2563eb", "#16a34a", "#d97706", "#9333ea"];
const NIVEAU_FARVER: Record<string, string> = { "Under 30 %": "#93c5fd", "30-49 %": "#3b82f6", "50 % og mere": "#1e3a8a" };

function rabatFarve(r: number) {
  return r >= 35 ? "#1d4ed8" : r >= 28 ? "#60a5fa" : "#f59e0b";
}

export function OverTid({ data }: { data: DashboardData }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data.overTid} margin={{ top: 10, right: 20, bottom: 30, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="maalt" angle={-35} textAnchor="end" fontSize={11} interval="preserveStartEnd" />
        <YAxis fontSize={12} allowDecimals={false} />
        <Tooltip />
        <Legend verticalAlign="top" height={30} />
        {data.butikker.map((b, i) => (
          <Line key={b} type="monotone" dataKey={b} name={b.replace("Netto ", "")} stroke={BUTIK_FARVER[i % 4]} strokeWidth={2} dot={{ r: 3 }} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

export function Kategorier({ data }: { data: DashboardData }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data.kategorier} layout="vertical" margin={{ top: 5, right: 40, bottom: 5, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" horizontal={false} />
        <XAxis type="number" fontSize={12} allowDecimals={false} />
        <YAxis type="category" dataKey="kategori" width={120} fontSize={12} />
        <Tooltip formatter={(v) => [String(v), "Nedsatte varer"]} />
        <Bar dataKey="antal" name="antal">
          {data.kategorier.map((k) => <Cell key={k.kategori} fill={rabatFarve(k.gnsRabat)} />)}
          <LabelList dataKey="antal" position="right" fontSize={11} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function RabatNiveau({ data }: { data: DashboardData }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data.rabatNiveau} margin={{ top: 10, right: 10, bottom: 40, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
        <XAxis dataKey="kategori" angle={-25} textAnchor="end" fontSize={11} interval={0} />
        <YAxis fontSize={12} allowDecimals={false} />
        <Tooltip />
        <Legend verticalAlign="top" height={30} />
        {data.niveauer.map((n) => <Bar key={n} dataKey={n} stackId="a" fill={NIVEAU_FARVER[n]} />)}
      </BarChart>
    </ResponsiveContainer>
  );
}

export function KoedModAndre({ data }: { data: DashboardData }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data.koed} margin={{ top: 25, right: 10, bottom: 5, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
        <XAxis dataKey="gruppe" fontSize={13} />
        <YAxis fontSize={12} unit=" %" />
        <Tooltip formatter={(v) => [`${Number(v).toLocaleString("da-DK")} %`, "Gns. rabat"]} />
        <Bar dataKey="gnsRabat" name="Gns. rabat">
          {data.koed.map((k) => <Cell key={k.gruppe} fill={k.gruppe === "Kød" ? "#f59e0b" : "#3b82f6"} />)}
          <LabelList dataKey="gnsRabat" position="top" formatter={(v) => `${Number(v).toLocaleString("da-DK")} %`} fontSize={13} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

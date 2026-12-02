"use client";

import { useEffect, useState } from "react";
import { hours } from "@/lib/site-config";

function fmt(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, "0")}`;
}

function compute() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const dayIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(
    get("weekday"),
  );
  const now = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
  const today = hours[dayIndex];
  if (!today) return "Hoje: fechado";
  if (now < today.open) return `Abre hoje às ${fmt(today.open)}`;
  if (now < today.close) return `Aberto agora até ${fmt(today.close)}`;
  return "Fechado agora";
}

export function OpenNow() {
  const [text, setText] = useState("Qua a dom: 9h30 às 16h");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setText(compute());
  }, []);
  return <span>{text}</span>;
}

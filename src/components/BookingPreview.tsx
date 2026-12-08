"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";

// Visual-only booking flow for the demo. Nothing is sent anywhere.
// Selections are stored as indexes so they survive a language switch.
const times = ["10:00", "11:00", "13:30", "15:00", "16:30", "18:00"];

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`border px-4 py-2.5 text-sm transition ${
        active ? "border-ink bg-ink text-paper" : "border-line text-ink/75 hover:border-ink/60"
      }`}
    >
      {children}
    </button>
  );
}

export function BookingPreview() {
  const { t } = useLang();
  const b = t.book;
  const all = t.services.groups.flatMap((g) => g.items);
  const [service, setService] = useState(0);
  const [barber, setBarber] = useState(0);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState(2);
  const [sent, setSent] = useState(false);
  const current = all[service];

  return (
    <div className="border border-line bg-mist p-6 md:p-10">
      <Step n="01" title={b.steps.service}>
        <select
          value={service}
          onChange={(e) => setService(Number(e.target.value))}
          className="w-full border border-line bg-paper px-4 py-3 text-ink outline-none focus:border-ink/60"
        >
          {t.services.groups.map((g) => (
            <optgroup key={g.category} label={g.category}>
              {g.items.map((s) => (
                <option key={s.name} value={all.indexOf(s)}>
                  {s.name} · {s.price} $
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </Step>
      <Step n="02" title={b.steps.barber}>
        <div className="flex flex-wrap gap-2">
          {b.barbers.map((x, i) => <Chip key={x} active={i === barber} onClick={() => setBarber(i)}>{x}</Chip>)}
        </div>
      </Step>
      <Step n="03" title={b.steps.date}>
        <div className="flex flex-wrap gap-2">
          {b.days.map((x, i) => <Chip key={x} active={i === day} onClick={() => setDay(i)}>{x}</Chip>)}
        </div>
      </Step>
      <Step n="04" title={b.steps.time}>
        <div className="flex flex-wrap gap-2">
          {times.map((x, i) => <Chip key={x} active={i === time} onClick={() => setTime(i)}>{x}</Chip>)}
        </div>
      </Step>

      <div className="mt-10 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-ink/65">
          <p className="font-serif text-2xl text-ink">{current.name}</p>
          <p className="mt-1">{b.barbers[barber]} · {b.days[day]} · {times[time]} · {current.price} $</p>
        </div>
        <button
          type="button"
          onClick={() => setSent(true)}
          className="border border-ink px-8 py-4 text-xs uppercase tracking-[0.36em] transition hover:bg-ink hover:text-paper"
        >
          {b.confirm}
        </button>
      </div>
      {sent && (
        <p role="status" className="mt-6 border-l-2 border-sand pl-4 text-sm text-ink/75">
          {b.demo}
        </p>
      )}
    </div>
  );
}

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <p className="mb-4 flex gap-4 text-xs uppercase tracking-[0.3em] text-sand">
        <span>{n}</span>
        <span className="text-ink">{title}</span>
      </p>
      {children}
    </div>
  );
}

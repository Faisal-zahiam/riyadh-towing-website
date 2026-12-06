"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { AREAS, waHref } from "@/lib/site";

// Normalise Arabic so typing "ياسمين", "الياسمين" or a variant hamza/ta-marbuta spelling all match.
const norm = (s: string) =>
  s
    .replace(/[ً-ٰٟـ]/g, "") // diacritics & tatweel
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/^ال/, "")
    .replace(/\s+/g, " ")
    .trim();

const ALL = AREAS.flatMap((a) => a.neighborhoods.map((n) => ({ name: n, area: a.name, slug: a.slug })));

export default function NeighborhoodSearch() {
  const [q, setQ] = useState("");
  const [area, setArea] = useState<string>("all");
  const [showAll, setShowAll] = useState(false);

  const results = useMemo(() => {
    const nq = norm(q);
    return ALL.filter((n) => (area === "all" || n.slug === area) && (!nq || norm(n.name).includes(nq)));
  }, [q, area]);

  const LIMIT = 12;
  const filtering = q.trim() !== "" || area !== "all";
  const visible = showAll || filtering ? results : results.slice(0, LIMIT);

  return (
    <div className="reveal rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">ابحث عن حيّك</span>
          <Search className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-neutral-400" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث عن حيّك… مثال: الياسمين"
            className="w-full rounded-xl border border-neutral-300 bg-mist py-3.5 pr-12 pl-4 text-lg outline-none focus:border-ink focus:ring-2 focus:ring-brand"
          />
        </label>
        <label>
          <span className="sr-only">تصفية حسب المنطقة</span>
          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full rounded-xl border border-neutral-300 bg-mist px-4 py-3.5 text-lg font-semibold outline-none focus:border-ink focus:ring-2 focus:ring-brand sm:w-48"
          >
            <option value="all">كل المناطق</option>
            {AREAS.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-4 text-sm text-neutral-500" aria-live="polite">
        {results.length ? `${results.length} حي` : "لم نجد الحي في القائمة"}
      </p>

      {results.length > 0 ? (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((n) => (
            <li
              key={n.slug + n.name}
              className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200 px-4 py-3"
            >
              <div>
                <p className="font-extrabold">حي {n.name}</p>
                <p className="text-sm text-neutral-500">{n.area}</p>
              </div>
              <a
                href={waHref(`السلام عليكم، أحتاج سطحة في حي ${n.name} (${n.area}).`)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`اطلب سطحة في حي ${n.name} عبر واتساب`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-wa px-3 py-2 text-sm font-bold text-white transition hover:brightness-110"
              >
                <WhatsAppIcon className="size-4" />
                اطلب
              </a>
            </li>
          ))}
          {visible.length < results.length && (
            <li className="sm:col-span-2 lg:col-span-3">
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="w-full rounded-xl border-2 border-dashed border-neutral-300 py-3 font-bold text-ink transition hover:border-brand hover:bg-brand/10"
              >
                عرض جميع الأحياء ({results.length})
              </button>
            </li>
          )}
        </ul>
      ) : (
        <div className="mt-4 rounded-xl bg-mist p-5 text-center">
          <p className="font-semibold">لم يظهر حيّك؟ أرسل لنا اسم الحي وموقعك عبر واتساب للتأكد من التغطية.</p>
          <a
            href={waHref(`السلام عليكم، أحتاج سطحة في حي ${q.trim() || "…"} بالرياض. هل تشملونه؟`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-lg bg-wa px-4 py-2.5 font-bold text-white"
          >
            <WhatsAppIcon className="size-5" /> اسأل عبر واتساب
          </a>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { Crosshair, Loader2, Send } from "lucide-react";
import { SITE, TRUCK_TYPES, waHref } from "@/lib/site";

type Fields = {
  name: string;
  phone: string;
  car: string;
  truck: string;
  location: string;
  destination: string;
  notes: string;
};

const EMPTY: Fields = { name: "", phone: "", car: "", truck: "", location: "", destination: "", notes: "" };

const toLatinDigits = (s: string) =>
  s.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));

// Accepts 05XXXXXXXX, 5XXXXXXXX, +9665XXXXXXXX, 009665XXXXXXXX (spaces/dashes ignored)
export const isSaudiMobile = (raw: string) => /^(?:\+?966|00966|0)?5\d{8}$/.test(toLatinDigits(raw).replace(/[\s-]/g, ""));

export function buildMessage(f: Fields) {
  const lines = [
    "السلام عليكم، أرغب في طلب سطحة 🚚",
    "",
    `👤 اسم العميل: ${f.name.trim()}`,
    `📱 رقم الجوال: ${toLatinDigits(f.phone).trim()}`,
    `🚗 نوع السيارة: ${f.car.trim()}`,
    `🛻 نوع السطحة المطلوبة: ${f.truck}`,
    `📍 موقع السيارة الحالي: ${f.location.trim()}`,
    `🏁 وجهة النقل: ${f.destination.trim()}`,
  ];
  if (f.notes.trim()) lines.push(`📝 ملاحظات إضافية: ${f.notes.trim()}`);
  lines.push("", "تم الإرسال من موقع سطحة الرياض");
  return lines.join("\n");
}

export default function RequestForm() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState("");
  const [sentUrl, setSentUrl] = useState("");

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof Fields, string>> = {};
    if (f.name.trim().length < 2) e.name = "يرجى إدخال الاسم.";
    if (!isSaudiMobile(f.phone)) e.phone = "يرجى إدخال رقم جوال سعودي صحيح مثل 05XXXXXXXX.";
    if (!f.car.trim()) e.car = "يرجى إدخال نوع السيارة.";
    if (!f.truck) e.truck = "يرجى اختيار نوع السطحة.";
    if (f.location.trim().length < 3) e.location = "يرجى إدخال موقع السيارة أو استخدام زر تحديد موقعي.";
    if (f.destination.trim().length < 2) e.destination = "يرجى إدخال وجهة النقل.";
    return e;
  };

  const onSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const url = waHref(buildMessage(f));
    setSentUrl(url);
    // Opens WhatsApp with the message pre-filled; the customer reviews and taps send.
    const w = window.open(url, "_blank");
    if (w) w.opener = null;
    else window.location.href = url; // popup blocked → open in the same tab
  };

  const locate = () => {
    setLocError("");
    if (!("geolocation" in navigator)) {
      setLocError("المتصفح لا يدعم تحديد الموقع، يرجى كتابة الموقع يدوياً.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const link = `https://maps.google.com/?q=${latitude.toFixed(6)},${longitude.toFixed(6)}`;
        setF((p) => ({ ...p, location: p.location.trim() ? `${p.location.trim()} – ${link}` : link }));
        setErrors((p) => ({ ...p, location: undefined }));
        setLocating(false);
      },
      () => {
        setLocError("تعذّر تحديد الموقع. تأكد من السماح بالوصول للموقع أو اكتبه يدوياً.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 15000 },
    );
  };

  const input =
    "w-full rounded-xl border bg-white px-4 py-3 text-base outline-none transition focus:border-ink focus:ring-2 focus:ring-brand";
  const cls = (k: keyof Fields) => `${input} ${errors[k] ? "border-red-500" : "border-neutral-300"}`;
  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`e-${k}`} className="mt-1.5 text-sm font-semibold text-red-600">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Fields) => ({
    id: `f-${k}`,
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" aria-label="نموذج طلب سطحة">
      <div>
        <label htmlFor="f-name" className="mb-1.5 block font-bold">
          اسم العميل <span className="text-red-600">*</span>
        </label>
        <input {...aria("name")} className={cls("name")} value={f.name} onChange={set("name")} autoComplete="name" />
        {err("name")}
      </div>
      <div>
        <label htmlFor="f-phone" className="mb-1.5 block font-bold">
          رقم الجوال <span className="text-red-600">*</span>
        </label>
        <input
          {...aria("phone")}
          className={cls("phone")}
          value={f.phone}
          onChange={set("phone")}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          dir="ltr"
          placeholder="05XXXXXXXX"
          style={{ textAlign: "right" }}
        />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="f-car" className="mb-1.5 block font-bold">
          نوع السيارة <span className="text-red-600">*</span>
        </label>
        <input {...aria("car")} className={cls("car")} value={f.car} onChange={set("car")} placeholder="مثال: تويوتا كامري 2020" />
        {err("car")}
      </div>
      <div>
        <label htmlFor="f-truck" className="mb-1.5 block font-bold">
          نوع السطحة المطلوبة <span className="text-red-600">*</span>
        </label>
        <select {...aria("truck")} className={cls("truck")} value={f.truck} onChange={set("truck")}>
          <option value="">اختر نوع السطحة</option>
          {TRUCK_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        {err("truck")}
      </div>
      <div className="sm:col-span-2">
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="f-location" className="font-bold">
            موقع السيارة الحالي <span className="text-red-600">*</span>
          </label>
          <button
            type="button"
            onClick={locate}
            disabled={locating}
            className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-sm font-bold text-white transition hover:bg-ink-soft disabled:opacity-60"
          >
            {locating ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Crosshair className="size-4" aria-hidden />}
            تحديد موقعي
          </button>
        </div>
        <input
          {...aria("location")}
          className={cls("location")}
          value={f.location}
          onChange={set("location")}
          placeholder="الحي، الشارع، أو أقرب معلم"
        />
        {err("location")}
        {locError && <p className="mt-1.5 text-sm text-amber-700">{locError}</p>}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-destination" className="mb-1.5 block font-bold">
          وجهة النقل <span className="text-red-600">*</span>
        </label>
        <input
          {...aria("destination")}
          className={cls("destination")}
          value={f.destination}
          onChange={set("destination")}
          placeholder="مثال: ورشة في حي السلي، أو مركز تقدير الحوادث"
        />
        {err("destination")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-notes" className="mb-1.5 block font-bold">
          ملاحظات إضافية
        </label>
        <textarea
          {...aria("notes")}
          className={`${cls("notes")} min-h-28`}
          value={f.notes}
          onChange={set("notes")}
          placeholder="حالة السيارة، هل تتحرك؟ هل هي منخفضة؟ موعد مفضل…"
        />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-wa px-6 py-4 text-lg font-extrabold text-white shadow-lg transition hover:brightness-110 sm:w-auto"
        >
          <Send className="size-5 -scale-x-100" aria-hidden />
          إرسال الطلب عبر واتساب
        </button>
        <p className="mt-3 text-sm text-neutral-500">
          عند الضغط سيتم فتح واتساب برسالة جاهزة تحتوي على بيانات طلبك لمراجعتها وإرسالها إلى{" "}
          <span dir="ltr">{SITE.phoneDisplay}</span>. لا نحفظ بياناتك على الموقع.
        </p>
        {sentUrl && (
          <p className="mt-3 rounded-lg bg-green-50 p-3 text-sm font-semibold text-green-800" role="status">
            تم تجهيز رسالتك. إذا لم يفتح واتساب تلقائياً،{" "}
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="underline">
              اضغط هنا لفتحه
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}

import Image from "next/image";
import { CheckCircle2, Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { IMAGES, SITE, waHref } from "@/lib/site";

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src={IMAGES.hero.src}
        alt={IMAGES.hero.alt}
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      {/* Darken towards the text side (right in RTL) for legibility */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-l from-ink via-ink/85 to-ink/40" aria-hidden />

      <div className="mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:min-h-[86vh]">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-sm font-bold text-brand">
            خدمة نقل السيارات داخل مدينة الرياض
          </p>
          <h1 className="text-4xl leading-tight font-extrabold sm:text-5xl lg:text-6xl">
            سطحة الرياض <span className="text-brand">–</span> لنقل السيارات
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-white/85 sm:text-xl">
            خدمات سطحات هيدروليك وعادية لنقل السيارات المعطلة والمصدومة داخل مدينة الرياض.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE.telHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-4 text-lg font-extrabold text-ink shadow-lg shadow-brand/20 transition hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              <Phone className="size-5" aria-hidden />
              اتصل الآن – <span dir="ltr">{SITE.phoneDisplay}</span>
            </a>
            <a
              href={waHref("السلام عليكم، أحتاج سطحة. هذا موقعي:")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/80 px-6 py-4 text-lg font-bold text-white transition hover:-translate-y-0.5 hover:border-wa hover:bg-wa"
            >
              <WhatsAppIcon className="size-6" />
              أرسل موقعك عبر واتساب
            </a>
          </div>

          <ul className="mt-9 grid gap-3 text-white/85 sm:grid-cols-3">
            {["سطحة هيدروليك وعادية", "الاتفاق على السعر قبل النقل", "تغطية أحياء الرياض"].map((t) => (
              <li key={t} className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="size-5 shrink-0 text-brand" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="hazard h-2" aria-hidden />
    </section>
  );
}

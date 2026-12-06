import Link from "next/link";
import { Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { AREAS, NAV, SERVICES, SITE, waHref } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white">
      <div className="hazard h-2" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <p className="text-2xl font-extrabold">{SITE.name}</p>
          <p className="mt-3 leading-7 text-white/70">
            خدمات سطحات هيدروليك وعادية لنقل السيارات المعطلة والمصدومة داخل مدينة الرياض.
          </p>
          <div className="mt-5 space-y-2">
            <a href={SITE.telHref} className="flex items-center gap-2 font-bold text-brand hover:underline">
              <Phone className="size-4" aria-hidden /> <span dir="ltr">{SITE.phoneDisplay}</span>
            </a>
            <a
              href={waHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-bold text-white hover:text-wa"
            >
              <WhatsAppIcon className="size-4" /> تواصل عبر واتساب
            </a>
          </div>
        </div>

        <nav aria-label="روابط سريعة">
          <p className="mb-4 text-lg font-extrabold text-brand">روابط سريعة</p>
          <ul className="space-y-2 text-white/75">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-brand">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="hover:text-brand">
                سياسة الخصوصية
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="mb-4 text-lg font-extrabold text-brand">خدماتنا</p>
          <ul className="space-y-2 text-white/75">
            {SERVICES.map((s) => (
              <li key={s.title}>
                <Link href="/#services" className="hover:text-brand">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-lg font-extrabold text-brand">مناطق الخدمة</p>
          <ul className="space-y-2 text-white/75">
            {AREAS.map((a) => (
              <li key={a.slug}>
                <Link href={`/areas/${a.slug}`} className="hover:text-brand">
                  {a.keyword}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-sm text-white/60 sm:flex-row sm:px-6">
          <p>© {year} {SITE.name}. جميع الحقوق محفوظة.</p>
          <Link href="/privacy" className="hover:text-brand">
            سياسة الخصوصية
          </Link>
        </div>
      </div>
    </footer>
  );
}

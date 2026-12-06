import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { AREAS } from "@/lib/site";

export default function Areas() {
  return (
    <section id="areas" aria-labelledby="areas-title" className="bg-ink py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="areas-title"
          dark
          eyebrow="مناطق الخدمة"
          title="نغطي جميع جهات مدينة الرياض"
          text="خدمة سطحة في شمال وجنوب وشرق وغرب ووسط الرياض."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {AREAS.map((a, i) => (
            <li key={a.slug} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <Link
                href={`/areas/${a.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-ink-line bg-ink-soft p-6 transition hover:-translate-y-1 hover:border-brand"
              >
                <span className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-brand text-ink">
                  <MapPin className="size-6" aria-hidden />
                </span>
                <h3 className="text-xl font-extrabold">{a.keyword}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-white/65">
                  {a.neighborhoods.slice(0, 5).join("، ")} وغيرها.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand">
                  تفاصيل {a.name}
                  <ArrowLeft className="size-4 transition group-hover:-translate-x-1" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

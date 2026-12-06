import { MapPinned, MessageCircle, Route } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { STEPS } from "@/lib/site";

const ICONS = [MessageCircle, MapPinned, Route];

export default function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="how-title" eyebrow="كيف تطلب الخدمة؟" title="ثلاث خطوات لطلب سطحة" />
        <ol className="relative grid gap-6 md:grid-cols-3">
          <div className="absolute top-12 right-[16%] left-[16%] hidden h-0.5 bg-[repeating-linear-gradient(90deg,var(--color-brand)_0_12px,transparent_12px_22px)] md:block" aria-hidden />
          {STEPS.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <li key={s.title} className="reveal relative text-center" style={{ transitionDelay: `${i * 120}ms` }}>
                <div className="relative mx-auto mb-5 flex size-24 items-center justify-center rounded-3xl bg-ink text-brand shadow-lg">
                  <Icon className="size-10" aria-hidden />
                  <span className="absolute -top-2 -left-2 flex size-8 items-center justify-center rounded-full bg-brand text-sm font-extrabold text-ink ring-4 ring-white">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-lg leading-8 text-neutral-600">{s.desc}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

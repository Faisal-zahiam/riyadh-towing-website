import { BadgeDollarSign, Layers, MapPin, MessagesSquare, ShieldCheck, Zap } from "lucide-react";
import { BENEFITS } from "@/lib/site";

const ICONS = [Zap, Layers, ShieldCheck, MapPin, BadgeDollarSign, MessagesSquare];

export default function WhyUs() {
  return (
    <section id="why" aria-labelledby="why-title" className="relative overflow-hidden bg-brand py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="reveal mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-extrabold tracking-wide text-ink/70">لماذا تختارنا؟</p>
          <h2 id="why-title" className="text-3xl font-extrabold text-ink sm:text-4xl">
            لماذا سطحة الرياض؟
          </h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b, i) => {
            const Icon = ICONS[i];
            return (
              <li
                key={b}
                className="reveal flex items-center gap-4 rounded-2xl bg-ink p-5 text-white"
                style={{ transitionDelay: `${(i % 3) * 80}ms` }}
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand text-ink">
                  <Icon className="size-6" aria-hidden />
                </span>
                <span className="text-lg font-bold">{b}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

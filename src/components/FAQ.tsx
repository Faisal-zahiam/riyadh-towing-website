import { Plus } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { FAQS } from "@/lib/site";

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading id="faq-title" eyebrow="الأسئلة الشائعة" title="أسئلة يطرحها عملاؤنا" />
        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <details
              key={f.q}
              name="faq"
              open={i === 0}
              className="reveal group rounded-2xl bg-white shadow-sm ring-1 ring-black/5 open:ring-2 open:ring-brand"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 text-lg font-extrabold sm:p-6">
                <h3>{f.q}</h3>
                <span className="faq-icon flex size-8 shrink-0 items-center justify-center rounded-full bg-ink text-brand transition-transform duration-300">
                  <Plus className="size-5" aria-hidden />
                </span>
              </summary>
              <p className="px-5 pb-6 text-lg leading-8 text-neutral-600 sm:px-6">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </section>
  );
}

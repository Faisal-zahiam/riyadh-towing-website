import Image from "next/image";
import WhatsAppIcon from "./WhatsAppIcon";
import SectionHeading from "./SectionHeading";
import { IMAGES, SERVICES, waHref } from "@/lib/site";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="services-title"
          eyebrow="خدماتنا"
          title="خدمات سطحة لنقل السيارات في الرياض"
          text="اختر الخدمة المناسبة لحالة سيارتك، واطلبها مباشرة عبر واتساب."
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const img = IMAGES[s.image];
            return (
              <li
                key={s.title}
                className="reveal group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl"
                style={{ transitionDelay: `${(i % 3) * 80}ms` }}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 rounded-md bg-brand px-2.5 py-1 text-xs font-extrabold text-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-extrabold">{s.title}</h3>
                  <p className="mt-2 flex-1 leading-7 text-neutral-600">{s.desc}</p>
                  <a
                    href={waHref(`السلام عليكم، أرغب في طلب خدمة: ${s.title}.\nموقع السيارة: \nوجهة النقل: `)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3 font-bold text-white transition hover:bg-wa"
                  >
                    <WhatsAppIcon className="size-5" />
                    اطلب عبر واتساب
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

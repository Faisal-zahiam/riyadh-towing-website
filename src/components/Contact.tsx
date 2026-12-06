import { Phone } from "lucide-react";
import RequestForm from "./RequestForm";
import WhatsAppIcon from "./WhatsAppIcon";
import { SITE, waHref } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.5fr]">
        <div className="reveal">
          <p className="mb-3 text-sm font-extrabold text-brand-dark">
            <span className="ml-2 inline-block h-1 w-8 rounded bg-brand align-middle" aria-hidden />
            اتصل بنا
          </p>
          <h2 id="contact-title" className="text-3xl font-extrabold sm:text-4xl">
            اطلب سطحة الآن
          </h2>
          <p className="mt-4 text-lg leading-8 text-neutral-600">
            اتصل بنا مباشرة، أو راسلنا على واتساب، أو املأ النموذج وسيتم تجهيز رسالة طلبك تلقائياً.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={SITE.telHref}
              className="flex items-center gap-4 rounded-2xl bg-ink p-5 text-white transition hover:-translate-y-0.5"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-brand text-ink">
                <Phone className="size-6" aria-hidden />
              </span>
              <span>
                <span className="block text-sm text-white/70">اتصال مباشر</span>
                <span dir="ltr" className="block text-2xl font-extrabold tracking-wide">
                  {SITE.phoneDisplay}
                </span>
              </span>
            </a>
            <a
              href={waHref("السلام عليكم، أحتاج سطحة في الرياض.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-wa p-5 text-white transition hover:-translate-y-0.5"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-white text-wa">
                <WhatsAppIcon className="size-7" />
              </span>
              <span>
                <span className="block text-sm text-white/85">واتساب</span>
                <span className="block text-xl font-extrabold">أرسل موقعك عبر واتساب</span>
              </span>
            </a>
          </div>
        </div>

        <div id="request" className="reveal rounded-3xl bg-mist p-5 ring-1 ring-black/5 sm:p-8">
          <h3 className="mb-6 text-2xl font-extrabold">نموذج طلب سطحة</h3>
          <RequestForm />
        </div>
      </div>
    </section>
  );
}

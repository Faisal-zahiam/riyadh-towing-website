import { Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { SITE, waHref } from "@/lib/site";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-4 left-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:left-6">
      <a
        href={waHref("السلام عليكم، أحتاج سطحة في الرياض.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
        className="animate-pulse-ring inline-flex size-14 items-center justify-center rounded-full bg-wa text-white shadow-xl transition hover:scale-105"
      >
        <WhatsAppIcon className="size-7" />
      </a>
      <a
        href={SITE.telHref}
        aria-label={`اتصل على ${SITE.phoneDisplay}`}
        className="inline-flex size-14 items-center justify-center rounded-full bg-brand text-ink shadow-xl ring-2 ring-ink transition hover:scale-105"
      >
        <Phone className="animate-ring size-6" aria-hidden />
      </a>
    </div>
  );
}

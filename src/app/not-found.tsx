import Link from "next/link";
import { SITE } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-6xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 text-2xl font-extrabold">الصفحة غير موجودة</h1>
      <p className="mt-3 text-neutral-600">
        تحتاج سطحة؟ اتصل بنا على <a href={SITE.telHref} dir="ltr" className="font-bold underline">{SITE.phoneDisplay}</a>
      </p>
      <Link href="/" className="mt-6 rounded-xl bg-ink px-6 py-3 font-bold text-white">
        العودة للرئيسية
      </Link>
    </section>
  );
}

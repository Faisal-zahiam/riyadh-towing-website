import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, MapPin, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { AREAS, SERVICES, SITE, waHref } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = AREAS.find((a) => a.slug === slug);
  if (!area) return {};
  const title = `${area.keyword} – سطحة هيدروليك وعادية | ${SITE.phoneDisplay}`;
  const description = `${area.intro} أحياء ${area.name}: ${area.neighborhoods.slice(0, 6).join("، ")}. اتصل ${SITE.phoneDisplay}.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/areas/${area.slug}` },
    openGraph: { title, description, url: `/areas/${area.slug}`, locale: "ar_SA", type: "website", siteName: SITE.name },
  };
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const area = AREAS.find((a) => a.slug === slug);
  if (!area) notFound();

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE.url}/` },
      { "@type": "ListItem", position: 2, name: area.keyword, item: `${SITE.url}/areas/${area.slug}` },
    ],
  };
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "نقل السيارات بالسطحة",
    name: area.keyword,
    provider: { "@id": `${SITE.url}/#business` },
    areaServed: { "@type": "Place", name: `${area.name}، الرياض` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumb, service]) }} />
      <section className="bg-ink py-16 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <nav aria-label="مسار التنقل" className="mb-6 text-sm text-white/60">
            <ol className="flex items-center gap-1">
              <li>
                <Link href="/" className="hover:text-brand">
                  الرئيسية
                </Link>
              </li>
              <li aria-hidden>
                <ChevronLeft className="size-4" />
              </li>
              <li aria-current="page" className="text-white">
                {area.keyword}
              </li>
            </ol>
          </nav>
          <h1 className="text-4xl font-extrabold sm:text-5xl">
            {area.keyword} <span className="text-brand">–</span> لنقل السيارات
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/80">{area.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE.telHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-4 text-lg font-extrabold text-ink hover:bg-brand-dark"
            >
              <Phone className="size-5" aria-hidden /> اتصل الآن – <span dir="ltr">{SITE.phoneDisplay}</span>
            </a>
            <a
              href={waHref(`السلام عليكم، أحتاج سطحة في ${area.name}. هذا موقعي:`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-wa px-6 py-4 text-lg font-bold text-white hover:brightness-110"
            >
              <WhatsAppIcon className="size-6" /> أرسل موقعك عبر واتساب
            </a>
          </div>
        </div>
      </section>
      <div className="hazard h-2" aria-hidden />

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="text-2xl font-extrabold sm:text-3xl">أحياء {area.name} التي نخدمها</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {area.neighborhoods.map((n) => (
              <li key={n}>
                <a
                  href={waHref(`السلام عليكم، أحتاج سطحة في حي ${n} (${area.name}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-neutral-200 px-4 py-3 font-bold transition hover:border-wa hover:bg-green-50"
                >
                  <span className="flex items-center gap-2">
                    <MapPin className="size-4 text-brand-dark" aria-hidden /> سطحة حي {n}
                  </span>
                  <WhatsAppIcon className="size-5 text-wa" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-neutral-600">لم تجد حيّك؟ راسلنا عبر واتساب باسم الحي للتأكد من التغطية.</p>

          <h2 className="mt-14 text-2xl font-extrabold sm:text-3xl">خدماتنا في {area.name}</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <li key={s.title} className="rounded-2xl bg-mist p-5">
                <h3 className="text-lg font-extrabold">{s.title}</h3>
                <p className="mt-1 leading-7 text-neutral-600">{s.desc}</p>
              </li>
            ))}
          </ul>

          <h2 className="mt-14 text-2xl font-extrabold sm:text-3xl">مناطق أخرى</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {AREAS.filter((a) => a.slug !== area.slug).map((a) => (
              <li key={a.slug}>
                <Link href={`/areas/${a.slug}`} className="inline-block rounded-full bg-ink px-4 py-2 font-bold text-white hover:bg-brand hover:text-ink">
                  {a.keyword}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl bg-brand p-6 sm:flex sm:items-center sm:justify-between">
            <p className="text-xl font-extrabold">جاهز لطلب سطحة في {area.name}؟</p>
            <Link href="/#request" className="mt-4 inline-block rounded-xl bg-ink px-6 py-3 font-bold text-white sm:mt-0">
              املأ نموذج الطلب
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description: "سياسة الخصوصية لموقع سطحة الرياض لنقل السيارات.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 leading-8 sm:px-6">
      <h1 className="text-3xl font-extrabold sm:text-4xl">سياسة الخصوصية</h1>
      <p className="mt-6 text-neutral-700">
        نحترم خصوصية زوار موقع {SITE.name}. توضح هذه الصفحة كيفية التعامل مع المعلومات عند استخدامك للموقع.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold">البيانات التي تُدخلها</h2>
      <p className="mt-3 text-neutral-700">
        لا يحفظ الموقع أي بيانات تدخلها في نموذج طلب السطحة، ولا يرسلها إلى أي خادم. عند الضغط على زر الإرسال يتم
        تجهيز رسالة نصية تحتوي على بياناتك وفتحها في تطبيق واتساب على جهازك، ولك حرية مراجعتها أو تعديلها أو عدم
        إرسالها.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold">الموقع الجغرافي</h2>
      <p className="mt-3 text-neutral-700">
        عند استخدام زر «تحديد موقعي» يطلب المتصفح إذنك لقراءة موقعك، ويُستخدم فقط لإضافة رابط الموقع إلى رسالة
        الطلب داخل جهازك. لا يتم تخزين الموقع لدينا.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold">التواصل عبر الهاتف وواتساب</h2>
      <p className="mt-3 text-neutral-700">
        المعلومات التي تشاركها معنا عبر الاتصال أو واتساب تُستخدم فقط لتقديم خدمة نقل السيارة التي طلبتها والتواصل
        معك بشأنها. يخضع استخدام واتساب لسياسة الخصوصية الخاصة به.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold">ملفات تعريف الارتباط</h2>
      <p className="mt-3 text-neutral-700">لا يستخدم الموقع ملفات تعريف ارتباط للتتبع أو الإعلانات.</p>

      <h2 className="mt-10 text-2xl font-extrabold">التواصل</h2>
      <p className="mt-3 text-neutral-700">
        لأي استفسار حول الخصوصية تواصل معنا على الرقم{" "}
        <a href={SITE.telHref} className="font-bold text-ink underline" dir="ltr">
          {SITE.phoneDisplay}
        </a>
        .
      </p>

      <h2 className="mt-10 text-2xl font-extrabold">حقوق الصور</h2>
      <p className="mt-3 text-neutral-700">
        الصور المستخدمة في الموقع صور توضيحية مولّدة بالذكاء الاصطناعي، ولا تمثل صوراً فعلية لأسطولنا أو لسيارات عملائنا.
      </p>
    </article>
  );
}

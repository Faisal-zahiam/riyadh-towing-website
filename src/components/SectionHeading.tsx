export default function SectionHeading({
  eyebrow,
  title,
  text,
  id,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  id?: string;
  dark?: boolean;
}) {
  return (
    <div className="reveal mx-auto mb-12 max-w-2xl text-center">
      <p className={`mb-3 text-sm font-extrabold tracking-wide ${dark ? "text-brand" : "text-brand-dark"}`}>
        <span className="ml-2 inline-block h-1 w-8 rounded bg-brand align-middle" aria-hidden />
        {eyebrow}
      </p>
      <h2 id={id} className={`text-3xl font-extrabold sm:text-4xl ${dark ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {text && <p className={`mt-4 text-lg leading-8 ${dark ? "text-white/75" : "text-neutral-600"}`}>{text}</p>}
    </div>
  );
}

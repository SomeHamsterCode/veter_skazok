export function PageHeader({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-12 pt-36 text-center">
      <p className="animate-rise text-xs font-semibold uppercase tracking-[0.35em] text-violet-500">
        {eyebrow}
      </p>
      <h1
        className="animate-rise mt-4 font-display text-5xl font-medium leading-tight text-ink sm:text-6xl"
        style={{ animationDelay: "120ms" }}
      >
        {title}
      </h1>
      {text && (
        <p
          className="animate-rise mx-auto mt-5 max-w-xl text-lg leading-relaxed text-violet-950/60"
          style={{ animationDelay: "240ms" }}
        >
          {text}
        </p>
      )}
    </div>
  );
}

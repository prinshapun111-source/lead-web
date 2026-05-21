export default function Problem() {
  return (
    <section className="px-6 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto grid max-w-6xl gap-8 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-8 md:grid-cols-[0.9fr_1.1fr] md:p-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">
            The Problem
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-none sm:text-5xl">
            Stop guessing what to fix in your marketing.
          </h2>
        </div>
        <div className="space-y-5 text-base leading-7 text-[var(--muted)] sm:text-lg">
          <p>
            If your business is not growing the way you want this consultation
            will help you understand exactly what to improve.
          </p>
          <p>Simple. Clear. Customized for your business.</p>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-5 text-[var(--foreground)]">
            Free 1:1 digital marketing consultation for business owners who want
            more customers, more inquiries, and more consistent growth.
          </div>
        </div>
      </div>
    </section>
  );
}

type BenefitsProps = {
  benefits: string[];
  steps: string[];
};

export default function Benefits({ benefits, steps }: BenefitsProps) {
  return (
    <section className="px-6 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-8 md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">
              How You Benefit From This Consultation
            </p>
            <div className="mt-8 grid gap-4">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit}
                  className="flex gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-5"
                >
                  <span className="font-[family-name:var(--font-display)] text-3xl leading-none text-[var(--foreground)]">
                    0{index + 1}
                  </span>
                  <p className="text-base leading-7 text-[var(--foreground)]">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-[var(--border)] bg-[linear-gradient(180deg,rgba(220,231,247,0.88),rgba(255,255,255,0.96))] p-8 md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">
              Process of This Consultation
            </p>
            <div className="mt-8 space-y-6">
              {steps.map((step, index) => (
                <div key={step} className="relative pl-12">
                  <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-semibold text-[var(--accent-foreground)]">
                    {index + 1}
                  </span>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                    Step {index + 1}
                  </p>
                  <p className="mt-2 text-base leading-7 text-[var(--foreground)]">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

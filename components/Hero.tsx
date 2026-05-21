import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="px-6 pb-14 pt-6 sm:px-8 sm:pb-20">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] px-6 py-8 shadow-[0_35px_100px_rgba(17,17,17,0.08)] backdrop-blur md:px-10 md:py-10">
        <div className="mb-10 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative h-14 w-24 overflow-hidden rounded-xl bg-white sm:h-16 sm:w-28">
              <Image
                src="/logo.png"
                alt="LS Digital Marketing"
                fill
                priority
                className="object-contain p-2"
              />
            </div>
            <div>
              <p className="font-[family-name:var(--font-display)] text-2xl leading-none text-[var(--accent)]">
                Digital
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.34em] text-[var(--muted)]">
                Marketing
              </p>
            </div>
          </div>
          <Link
            href="#booking-form"
            className="hidden rounded-full bg-[var(--cta)] px-5 py-3 text-sm font-semibold text-[var(--accent-foreground)] transition-colors duration-300 hover:bg-[var(--cta-hover)] sm:inline-flex"
          >
            Book Free Consultation
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.34em] text-[var(--muted)]">
              Free 1:1 Digital Marketing Consultation
            </p>
            <h1 className="max-w-3xl font-[family-name:var(--font-display)] text-4xl leading-[0.97] sm:text-5xl lg:text-6xl">
              Stop Guessing Your Marketing Get a Customized Growth Strategy for
              Your Business
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
              Free 1:1 digital marketing consultation for business owners who
              want more customers, more inquiries, and more consistent growth.
            </p>
            <p className="mt-6 max-w-xl text-base leading-7 text-[var(--foreground)]">
              If your business is not growing the way you want this
              consultation will help you understand exactly what to improve.
              Simple. Clear. Customized for your business.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="#booking-form"
                className="inline-flex items-center justify-center rounded-full bg-[var(--cta)] px-7 py-4 text-sm font-semibold text-[var(--accent-foreground)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--cta-hover)]"
              >
                Book Free Consultation
              </Link>
              <p className="text-sm text-[var(--muted)]">
                Customized marketing strategy for your business for FREE.
              </p>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-[var(--border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(220,231,247,0.92))] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
              What You Get
            </p>
            <div className="mt-6 space-y-4">
              {[
                "More customers",
                "More inquiries",
                "More consistent growth"
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-white/80 px-4 py-4"
                >
                  <span className="text-sm font-medium text-[var(--foreground)]">
                    {item}
                  </span>
                  <span className="font-[family-name:var(--font-display)] text-2xl">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

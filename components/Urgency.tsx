import Link from "next/link";

export default function Urgency() {
  return (
    <section className="px-6 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-[var(--accent)] px-8 py-10 text-[var(--accent-foreground)] shadow-[0_35px_100px_rgba(17,17,17,0.18)] md:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-white/70">
              Limited Free Consultation Availability
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-none sm:text-5xl">
              Book the Call Free 1:1 Consultation
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/78 sm:text-lg">
              Get a customized marketing strategy designed for your business
              goals and current challenges.
            </p>
          </div>
          <div className="rounded-[1.75rem] border border-white/12 bg-white/8 p-6">
            <p className="text-sm leading-7 text-white/78">
              Book your consultation while free 1:1 slots are available.
            </p>
            <Link
              href="#booking-form"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[var(--cta)] px-6 py-4 text-sm font-semibold text-[var(--accent-foreground)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--cta-hover)]"
            >
              Book Free Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

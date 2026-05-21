import Link from "next/link";

export const metadata = {
  title: "Thank You | Free 1:1 Consultation",
  description:
    "Thank you for requesting your free 1:1 digital marketing consultation."
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] px-6 py-10 text-[var(--foreground)] sm:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-3xl items-center">
        <section className="w-full rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-8 shadow-[0_30px_80px_rgba(17,17,17,0.08)] backdrop-blur md:p-12">
          <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-lg font-semibold text-[var(--accent-foreground)]">
            01
          </div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">
            Consultation Request Received
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl leading-none sm:text-5xl">
            Thank you for booking your free consultation.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            Your details have been submitted. The next step is to keep an eye on
            your email and WhatsApp so we can confirm your 1:1 consultation and
            move forward with your customized marketing strategy.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              "Check your active email for follow-up details",
              "Keep your WhatsApp number available for confirmation",
              "Prepare your current business goals and challenges"
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-4 text-sm leading-6 text-[var(--muted)]"
              >
                {item}
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-[var(--cta)] px-6 py-3 text-sm font-semibold text-[var(--accent-foreground)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--cta-hover)]"
            >
              Back to Landing Page
            </Link>
            <a
              href="mailto:hello@example.com"
              className="inline-flex items-center justify-center rounded-full border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors duration-300 hover:bg-[var(--cta-hover)] hover:text-[var(--accent-foreground)]"
            >
              Check Email Details
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}

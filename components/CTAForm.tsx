"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type FormValues = {
  fullName: string;
  email: string;
  whatsapp: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  fullName: "",
  email: "",
  whatsapp: "",
  message: ""
};

export default function CTAForm() {
  const router = useRouter();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = "Full Name is required.";
    }

    if (!values.email.trim()) {
      nextErrors.email = "Active Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!values.whatsapp.trim()) {
      nextErrors.whatsapp = "WhatsApp Number is required.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    router.push("/thank-you");
  };

  return (
    <section id="booking-form" className="px-6 pb-12 pt-8 sm:px-8 sm:pb-20 sm:pt-12">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-8 shadow-[0_35px_100px_rgba(17,17,17,0.08)] md:p-10">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">
              Booking Section
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-none sm:text-5xl">
              Book the Call
            </h2>
            <p className="mt-4 text-lg text-[var(--foreground)]">
              Free 1:1 Consultation
            </p>
            <p className="mt-5 max-w-md text-base leading-7 text-[var(--muted)]">
              Get a customized marketing strategy designed for your business
              goals and current challenges.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="grid gap-5">
            <Field
              label="Full Name"
              name="fullName"
              value={values.fullName}
              error={errors.fullName}
              placeholder="Enter your full name"
              required
              onChange={(value) =>
                setValues((current) => ({ ...current, fullName: value }))
              }
            />
            <Field
              label="Active Email"
              name="email"
              type="email"
              value={values.email}
              error={errors.email}
              placeholder="Enter your active email"
              required
              onChange={(value) =>
                setValues((current) => ({ ...current, email: value }))
              }
            />
            <Field
              label="WhatsApp Number"
              name="whatsapp"
              value={values.whatsapp}
              error={errors.whatsapp}
              placeholder="Enter your WhatsApp number"
              required
              onChange={(value) =>
                setValues((current) => ({ ...current, whatsapp: value }))
              }
            />
            <Field
              label="Anything you want to say"
              name="message"
              value={values.message}
              error={errors.message}
              placeholder="Share your goals or current marketing challenges"
              textarea
              onChange={(value) =>
                setValues((current) => ({ ...current, message: value }))
              }
            />
            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[var(--muted)]">
                We respect your privacy. No spam.
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center rounded-full bg-[var(--cta)] px-7 py-4 text-sm font-semibold text-[var(--accent-foreground)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--cta-hover)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Submitting..." : "Book Free Consultation"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

type FieldProps = {
  label: string;
  name: string;
  value: string;
  error?: string;
  placeholder: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  onChange: (value: string) => void;
};

function Field({
  label,
  name,
  value,
  error,
  placeholder,
  type = "text",
  required = false,
  textarea = false,
  onChange
}: FieldProps) {
  const className =
    "w-full rounded-2xl border bg-[var(--surface-strong)] px-4 py-3.5 text-sm text-[var(--foreground)] outline-none transition-colors placeholder:text-[var(--muted)] focus:border-black";

  return (
    <label className="block" htmlFor={name}>
      <span className="mb-2 block text-sm font-medium text-[var(--foreground)]">
        {label}
      </span>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          rows={5}
          required={required}
          aria-invalid={Boolean(error)}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={`${className} resize-none ${
            error ? "border-red-500" : "border-[var(--border)]"
          }`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          aria-invalid={Boolean(error)}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={`${className} ${
            error ? "border-red-500" : "border-[var(--border)]"
          }`}
        />
      )}
      {error ? <span className="mt-2 block text-sm text-red-600">{error}</span> : null}
    </label>
  );
}

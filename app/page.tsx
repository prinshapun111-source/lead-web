import Benefits from "@/components/Benefits";
import CTAForm from "@/components/CTAForm";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Urgency from "@/components/Urgency";

const benefits = [
  "Find out why your marketing is not bringing enough customers",
  "Get a customized strategy for your business",
  "Learn what is wasting your time and money",
  "Understand how to get more leads consistently",
  "Get clear direction instead of guessing"
];

const steps = [
  "Fill out the form and book your call",
  "We discuss your business, goals, and current marketing",
  "Get a customized marketing strategy for your business"
];

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <Problem />
      <Benefits benefits={benefits} steps={steps} />
      <Urgency />
      <CTAForm />
    </main>
  );
}

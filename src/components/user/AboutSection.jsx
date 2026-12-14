"use client";

import {
  CalendarClock,
  CheckCircle2,
  ShieldCheck,
  Target,
} from "lucide-react";

import { FloatingCircles } from "@/components/ui/FloatingCircles";

const PILLARS = [
  {
    icon: Target,
    title: "Personalized Learning Plans",
    body: "Every student starts with a free demo class, so we know where they stand and plan lessons around what they actually need.",
  },
  {
    icon: ShieldCheck,
    title: "Experienced Tutors",
    body: "Tutors who teach one student at a time, matched to your child's subject and level.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Scheduling",
    body: "Parents choose the days and timings, and the course runs as long as your child needs. No fixed batches, no fixed duration.",
  },
];

const HIGHLIGHTS = [
  "1-on-1 live classes, never pre-recorded",
  "Aligned to your school board and exam pattern",
  "Flexible rescheduling with no lost lessons",
  "Recorded sessions for revision anytime",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative isolate bg-background py-20 sm:py-28"
    >
      <FloatingCircles flip />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-20">
          
          {/* Left content */}
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
              About Stylus
            </span>

            <h2
              id="about-heading"
              className="mt-4 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl"
            >
              Foundation is everything.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              How a child thinks, solves problems and copes with high school
              depends on how they were taught when they were small. At Stylus,
              every student learns one-to-one, at their own pace, so gaps get
              fixed before they grow.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-foreground"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right pillar cards */}
          <ul className="grid gap-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <li
                  key={pillar.title}
                  className="group rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lift sm:p-7"
                >
                  <span className="grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 text-lg font-bold">
                    {pillar.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pillar.body}
                  </p>
                </li>
              );
            })}
          </ul>

        </div>
      </div>
    </section>
  );
}
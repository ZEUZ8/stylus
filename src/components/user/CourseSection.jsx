"use client";

import {
  ArrowRight,
  Blocks,
  BookOpen,
  GraduationCap,
  MessagesSquare,
  Mic,
  Palette,
} from "lucide-react";

import { FloatingCircles } from "@/components/ui/FloatingCircles";

const COURSES = [
  {
    icon: GraduationCap,
    title: "Academic Tuition",
    levels: "KG to PG · All subjects",
    body: "One-to-one classes in every school and college subject, planned around the student's syllabus, exams and pace.",
    tag: "Most booked",
  },
  {
    icon: Blocks,
    title: "Preschool Learning",
    levels: "Preschool · Little learners",
    body: "Online preschool sessions with phonics, numbers, language basics, rhymes and activity-based learning.",
  },
  {
    icon: Palette,
    title: "Abacus & Drawing",
    levels: "Skill development",
    body: "Abacus for quick, confident mental maths, and drawing classes that build creativity and a steady hand.",
  },
  {
    icon: Mic,
    title: "Spoken English",
    levels: "All levels · Language learning",
    body: "Regular speaking practice to build fluency, clear pronunciation and the confidence to talk without hesitation.",
  },
  {
    icon: MessagesSquare,
    title: "Spoken Malayalam",
    levels: "All levels · Language learning",
    body: "Learn to speak Malayalam with confidence, starting from everyday words and simple conversations.",
  },
  {
    icon: BookOpen,
    title: "Arabic & Madrasa Classes",
    levels: "All levels · Language learning",
    body: "Arabic language lessons and Madrasa classes taught one-to-one, at a pace that suits the child.",
  },
];

export default function CoursesSection() {
  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className="relative isolate bg-secondary/40 py-20 sm:py-28"
    >
      <FloatingCircles />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
            Our Courses
          </span>

          <h2
            id="courses-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl"
          >
            Expert tutoring across 15+ subjects
          </h2>

          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            Choose a subject, tell us the goal, and we match you with an
            educator who has taught it hundreds of times before.
          </p>
        </div>

        {/* Course cards */}
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course) => {
            const Icon = course.icon;

            return (
              <li
                key={course.title}
                className="group relative flex h-full flex-col rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-lift sm:p-7"
              >
                {course.tag && (
                  <span className="absolute right-5 top-5 rounded-full bg-accent/20 px-3 py-1 text-[0.7rem] font-bold text-accent-foreground">
                    {course.tag}
                  </span>
                )}

                <span className="grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>

                <h3 className="mt-5 text-lg font-bold">
                  {course.title}
                </h3>

                <p className="mt-1 text-xs font-semibold text-primary">
                  {course.levels}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {course.body}
                </p>
              </li>
            );
          })}
        </ul>

        {/* CTA button */}
        <div className="mt-12 flex justify-center">
          <a
            href="#contact"
            className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-7 text-base font-medium text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
          >
            Book a free demo class
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
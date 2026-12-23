"use client";
import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { AcademicCapIcon, ArrowUpRightIcon, CheckBadgeIcon } from "@heroicons/react/24/outline";
import Reveal from "./Reveal";
import { profile, skillGroups, education, certifications } from "../data";

const TABS = [
  {
    id: "skills",
    title: "Skills",
    content: (
      <dl className="space-y-5">
        {skillGroups.map((group) => (
          <div key={group.title} className="grid gap-2 sm:grid-cols-[140px_1fr] sm:gap-4">
            <dt className="pt-1.5 text-sm font-medium text-primary-300">{group.title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-sm text-white/80"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    id: "education",
    title: "Education",
    content: (
      <ol className="relative space-y-5 border-l border-white/10 pl-6">
        {education.map((e) => (
          <li key={e.degree} className="relative">
            <span className="absolute -left-[33px] top-0.5 grid h-5 w-5 place-items-center rounded-full bg-ink-900 ring-1 ring-primary-400/60">
              <AcademicCapIcon className="h-3 w-3 text-primary-300" />
            </span>
            <p className="font-medium text-white">{e.degree}</p>
            <p className="text-sm text-muted">{e.school}</p>
          </li>
        ))}
      </ol>
    ),
  },
  {
    id: "certifications",
    title: "Certifications",
    content: (
      <ul className="grid gap-2.5 sm:grid-cols-2">
        {certifications.map((c) => (
          <li key={c.name} className="flex items-center gap-2.5 text-sm text-white/80">
            <CheckBadgeIcon className="h-5 w-5 shrink-0 text-primary-400" />
            {c.url ? (
              <a
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 underline decoration-white/20 underline-offset-4 transition hover:text-white hover:decoration-primary-300"
              >
                {c.name}
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            ) : (
              c.name
            )}
          </li>
        ))}
      </ul>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState("skills");
  const current = TABS.find((t) => t.id === tab);

  return (
    <section id="about" className="container-page py-24">
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative lg:col-span-5">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/10">
            <Image
              src="/images/about-image.png"
              alt="Developer workspace illustration"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent" />
          </div>
          <div className="absolute -right-3 -top-3 -z-10 h-full w-full rounded-[2rem] border border-primary-400/20" />
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow">About me</p>
            <h2 className="section-title mt-4">
              Building apps that feel <span className="text-gradient">fast and simple</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-6 max-w-[62ch] space-y-4 text-base leading-relaxed text-muted lg:text-lg">
            {profile.about.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.15} className="mt-10">
            <div role="tablist" aria-label="About details" className="inline-flex gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={tab === t.id}
                  aria-controls="about-panel"
                  onClick={() => setTab(t.id)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    tab === t.id ? "text-white" : "text-muted hover:text-white"
                  }`}
                >
                  {tab === t.id && (
                    <motion.span
                      layoutId="about-tab"
                      className="absolute inset-0 rounded-full bg-brand-gradient"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{t.title}</span>
                </button>
              ))}
            </div>

            <div
              id="about-panel"
              role="tabpanel"
              aria-labelledby={`tab-${tab}`}
              className="mt-7 min-h-[150px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  {current.content}
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

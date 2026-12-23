"use client";
import React from "react";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { ArrowDownTrayIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { profile, socials } from "../data";
import { socialIcons } from "./Icons";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 18, delay: 0.1 + i * 0.1 },
  }),
};

const HeroSection = () => {
  return (
    <section className="relative isolate pb-16 pt-32 sm:pt-40 lg:pb-24">
      {/* Ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(168,85,247,0.22),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 -z-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(236,72,153,0.14),transparent)]"
      />

      <div className="container-page grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to new opportunities
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Hello, I&apos;m <span className="text-gradient">{profile.name}</span>
            <span className="mt-3 block min-h-[1.1em] text-3xl font-medium text-white/80 sm:text-4xl lg:text-5xl">
              <TypeAnimation
                sequence={profile.roles}
                wrapper="span"
                speed={45}
                repeat={Infinity}
                cursor
              />
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a href="#contact" className="btn-primary group">
              Hire me
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href={profile.cv} download className="btn-ghost">
              <ArrowDownTrayIcon className="h-4 w-4" />
              Download CV
            </a>
          </motion.div>

          <motion.ul
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 flex items-center gap-2"
          >
            {socials.map((s) => {
              const Icon = socialIcons[s.icon];
              return (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={s.name}
                    className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 text-muted transition hover:-translate-y-0.5 hover:border-primary-400/50 hover:text-white"
                  >
                    <Icon />
                  </a>
                </li>
              );
            })}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 60, damping: 16, delay: 0.25 }}
          className="relative mx-auto w-full max-w-[380px] lg:col-span-5 lg:max-w-none"
        >
          <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-brand-gradient opacity-25 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-ink-800 to-ink-950 p-2">
            <div className="relative aspect-[856/885] overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_50%_30%,rgba(168,85,247,0.25),transparent_70%)]">
              <Image
                src="/images/dp.png"
                alt="Portrait of Aswin"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 380px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="surface absolute -bottom-5 -left-4 flex items-center gap-3 px-4 py-3 backdrop-blur-xl sm:-left-8">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient font-display text-lg font-semibold">
              3+
            </span>
            <span className="text-sm leading-tight text-muted">
              years building
              <br />
              <span className="text-white">mobile &amp; web apps</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

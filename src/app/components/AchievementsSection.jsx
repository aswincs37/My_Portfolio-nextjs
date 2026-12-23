"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, useInView } from "framer-motion";
import Reveal from "./Reveal";
import { stats, techStack } from "../data";

const Counter = ({ to }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return <span ref={ref}>{value}</span>;
};

const AchievementsSection = () => {
  return (
    <section aria-label="Highlights" className="container-page pb-24">
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="surface px-7 py-8">
            <p className="font-display text-5xl font-semibold tracking-tight tabular-nums text-white">
              <Counter to={s.value} />
              <span className="text-gradient">{s.suffix}</span>
            </p>
            <p className="mt-2 text-sm text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2} className="surface mt-4 overflow-hidden py-6">
        <p className="mb-5 px-7 text-sm text-muted">Tools I work with</p>
        <div className="relative [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <ul className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
            {[...techStack, ...techStack].map((t, i) => (
              <li
                key={i}
                aria-hidden={i >= techStack.length}
                className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-2.5"
              >
                {t.icon ? (
                  <Image
                    src={`/images/${t.icon}`}
                    alt=""
                    width={22}
                    height={22}
                    className="h-[22px] w-[22px] object-contain"
                  />
                ) : (
                  <span className="grid h-[22px] w-[22px] place-items-center">
                    <span className="h-2.5 w-2.5 rounded-[3px] bg-brand-gradient" />
                  </span>
                )}
                <span className="whitespace-nowrap text-sm text-white/80">{t.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
};

export default AchievementsSection;

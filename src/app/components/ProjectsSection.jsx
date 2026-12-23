"use client";
import React, { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import { projects } from "../data";

const FILTERS = ["All", "Web", "Mobile"];

// Column spans on a 6-column grid: a wide 4+2 opening row, then rows of three,
// with the tail re-balanced into halves so no row is left with a gap.
const spansFor = (n) => {
  if (n <= 3) return Array(n).fill(6 / n);
  const rest = n - 2;
  const rem = rest % 3;
  const halves = rem === 0 ? 0 : rem === 2 ? 2 : 4;
  return [4, 2, ...Array(rest - halves).fill(2), ...Array(halves).fill(3)];
};

const SPAN_CLASS = { 2: "md:col-span-2", 3: "md:col-span-3", 4: "md:col-span-4", 6: "md:col-span-6" };

const INITIAL_COUNT = 8;

const ProjectsSection = () => {
  const [filter, setFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const matching = projects.filter((p) => filter === "All" || p.category === filter);
  const visible = showAll
    ? matching
    : matching.filter((p) => !p.archived).slice(0, INITIAL_COUNT);
  const hiddenCount = matching.length - visible.length;

  return (
    <section id="projects" className="container-page py-24">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <Reveal>
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title mt-4">My projects</h2>
          <p className="mt-4 max-w-md text-muted">
            Web and mobile apps I&apos;ve built — from a shade-aware route planner in Japan to
            e-commerce, real-time chat and club management.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            role="group"
            aria-label="Filter projects"
            className="inline-flex gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  filter === f ? "text-white" : "text-muted hover:text-white"
                }`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 rounded-full bg-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <LayoutGroup>
        <motion.ul layout className="mt-12 grid gap-5 md:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => {
              const span = spansFor(visible.length)[i];
              return (
                <motion.li
                  layout
                  key={project.title}
                  className={SPAN_CLASS[span]}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 120, damping: 20, delay: i * 0.05 }}
                >
                  <ProjectCard project={project} featured={span >= 3} />
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        {hiddenCount > 0 && (
          <button onClick={() => setShowAll(true)} className="btn-ghost">
            Show all projects ({matching.length})
          </button>
        )}
        <a
          href="https://github.com/aswincs37?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-white"
        >
          More on GitHub
          <ArrowUpRightIcon className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
};

export default ProjectsSection;

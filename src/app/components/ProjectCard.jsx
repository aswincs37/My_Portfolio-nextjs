import React from "react";
import Image from "next/image";
import { ArrowUpRightIcon, CodeBracketIcon } from "@heroicons/react/24/outline";

// Shown for projects without a screenshot: a branded panel with the project's initials.
const Placeholder = ({ title, stack }) => {
  const initials = title
    .split(/[\s—-]+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-ink-950">
      <div className="absolute -left-10 -top-16 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(168,85,247,0.45),transparent)] transition duration-700 group-hover:translate-x-6" />
      <div className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(236,72,153,0.35),transparent)] transition duration-700 group-hover:-translate-x-6" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <div className="relative flex h-full flex-col items-center justify-center gap-3">
        <span className="font-display text-6xl font-semibold tracking-tight text-white/90">{initials}</span>
        <span className="text-xs tracking-wide text-white/50">{stack.join(" · ")}</span>
      </div>
    </div>
  );
};

const ProjectCard = ({ project, featured = false }) => {
  const { title, description, image, stack, category, gitUrl, previewUrl } = project;

  return (
    <article className="group surface flex h-full flex-col overflow-hidden p-2 transition duration-300 hover:-translate-y-1 hover:border-primary-400/25 hover:shadow-[0_20px_60px_-25px] hover:shadow-primary-500/40">
      <div
        className={`relative overflow-hidden rounded-[1.25rem] bg-ink-950 ${
          featured ? "aspect-[16/10]" : "aspect-[4/3] md:aspect-auto md:min-h-[240px] md:flex-1"
        }`}
      >
        {image ? (
          <Image
            src={image}
            alt={`Screenshot of ${title}`}
            fill
            sizes={featured ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
            className="object-cover object-top transition duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <Placeholder title={title} stack={stack} />
        )}
        <span className="absolute left-3 top-3 rounded-md bg-ink-900/80 px-2.5 py-1 text-xs font-medium text-white/90 backdrop-blur">
          {category}
        </span>
      </div>

      <div className={`flex flex-col px-4 pb-4 pt-5 ${featured ? "flex-1" : ""}`}>
        <h3 className="font-display text-xl font-semibold tracking-tight text-white">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-5">
          <ul className="flex flex-wrap gap-1.5">
            {stack.map((s) => (
              <li key={s} className="rounded-md bg-white/[0.05] px-2 py-1 text-xs text-white/70">
                {s}
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 gap-1.5">
            {gitUrl && (
              <a
                href={gitUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Source code for ${title}`}
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-muted transition hover:border-white/30 hover:text-white"
              >
                <CodeBracketIcon className="h-5 w-5" />
              </a>
            )}
            {previewUrl && (
              <a
                href={previewUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Live preview of ${title}`}
                className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient text-white transition hover:brightness-110"
              >
                <ArrowUpRightIcon className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;

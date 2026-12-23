"use client";
import React, { useState } from "react";
import { CheckCircleIcon, ExclamationCircleIcon, PaperAirplaneIcon } from "@heroicons/react/24/outline";
import Reveal from "./Reveal";
import { profile, socials } from "../data";
import { socialIcons } from "./Icons";

const EmailSection = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      email: form.email.value.trim(),
      subject: form.subject.value.trim(),
      message: form.message.value.trim(),
    };

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Message could not be sent.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Connection failed. Check your internet and try again."
          : err.message
      );
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="container-page py-24">
      <div className="surface relative isolate overflow-hidden p-6 sm:p-10 lg:p-14">
        <div
          aria-hidden="true"
          className="absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgba(168,85,247,0.25),transparent)]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-40 right-0 -z-10 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgba(236,72,153,0.15),transparent)]"
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h2 className="section-title mt-4">
              Let&apos;s build <span className="text-gradient">something together</span>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              I&apos;m currently looking for new opportunities and my inbox is always open.
              Whether you have a question or just want to say hi, I&apos;ll get back to you.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-block font-display text-xl font-medium text-white underline decoration-primary-400/50 underline-offset-8 transition hover:decoration-primary-300 sm:text-2xl"
            >
              {profile.email}
            </a>

            <ul className="mt-10 grid max-w-sm grid-cols-2 gap-2">
              {socials.map((s) => {
                const Icon = socialIcons[s.icon];
                return (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-muted transition hover:border-primary-400/40 hover:text-white"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                      {s.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            {status === "sent" ? (
              <div
                role="status"
                className="flex h-full min-h-[360px] flex-col items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.04] p-8 text-center"
              >
                <CheckCircleIcon className="h-12 w-12 text-emerald-400" />
                <p className="mt-4 font-display text-2xl font-semibold">Message sent</p>
                <p className="mt-2 max-w-xs text-sm text-muted">
                  Thanks for reaching out. I&apos;ll reply to your email soon.
                </p>
                <button onClick={() => setStatus("idle")} className="btn-ghost mt-6">
                  Send another
                </button>
              </div>
            ) : (
              <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate={false}>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-white/90">
                    Your email
                  </label>
                  <input
                    name="email"
                    type="email"
                    id="email"
                    required
                    autoComplete="email"
                    className="field"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="mb-2 block text-sm font-medium text-white/90">
                    Subject
                  </label>
                  <input
                    name="subject"
                    type="text"
                    id="subject"
                    required
                    maxLength={150}
                    className="field"
                    placeholder="Project idea, job opening, or just hi"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-white/90">
                    Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    required
                    rows={5}
                    maxLength={5000}
                    className="field resize-y"
                    placeholder="Tell me a little about it..."
                  />
                </div>

                {status === "error" && (
                  <p role="alert" className="flex items-center gap-2 text-sm text-rose-400">
                    <ExclamationCircleIcon className="h-5 w-5 shrink-0" />
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary w-full disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send message
                      <PaperAirplaneIcon className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default EmailSection;

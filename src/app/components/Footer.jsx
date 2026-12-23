import React from "react";
import Image from "next/image";
import { ArrowUpIcon } from "@heroicons/react/24/outline";

const Footer = () => {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="container-page flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <a href="#main" aria-label="Back to top" className="flex items-center">
          <Image
            src="/images/logo.svg"
            alt="ACS"
            width={102}
            height={32}
            className="h-6 w-auto opacity-80 transition hover:opacity-100"
          />
        </a>
        <p className="text-sm text-white/40">
          © {new Date().getFullYear()} Aswin. Built with Next.js &amp; Tailwind CSS.
        </p>
        <a
          href="#main"
          className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-white"
        >
          Back to top
          <ArrowUpIcon className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;

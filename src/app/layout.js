import "./globals.css";
import { Inter, Outfit } from "next/font/google";

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const display = Outfit({ subsets: ["latin"], variable: "--font-display" });

export const metadata = {
  // Change this if the site moves to a custom domain.
  metadataBase: new URL("https://my-portfolio-nextjs-gules.vercel.app"),
  title: "Aswin — Flutter & React Developer",
  description:
    "Portfolio of Aswin, a Flutter and React developer building mobile and web apps with Firebase, Next.js and Node.js.",
  openGraph: {
    title: "Aswin — Flutter & React Developer",
    description:
      "Mobile and web apps built with Flutter, React, Next.js and Firebase.",
    images: ["/images/dp.png"],
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink-900"
        >
          Skip to content
        </a>
        {children}
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}

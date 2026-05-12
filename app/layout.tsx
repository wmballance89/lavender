import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { SoundProvider } from "@/components/providers/SoundProvider";
import { WandCursor } from "@/components/fx/WandCursor";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lavender — the email intelligence company",
  description:
    "Ora researches, reasons, and writes — like your top rep, but backed by billions of emails. Built by Lavender, the home of The Coach and the #EmailWizard community.",
  metadataBase: new URL("https://lavender.ai"),
  openGraph: {
    title: "Lavender — the email intelligence company",
    description:
      "Watch Ora research a prospect, reason through the angle, and draft an email worth replying to.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <SoundProvider>
          <WandCursor />
          {children}
        </SoundProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PulseFinder | Find Top Doctors Nearby",
  description:
    "Discover highly-rated doctors nearby with instant booking options, specialties, and patient reviews tailored to your health priorities."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-slate-50">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}

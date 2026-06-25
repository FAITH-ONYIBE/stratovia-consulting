import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stratovia Studio",
  description: "Content management for Stratovia Consulting",
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
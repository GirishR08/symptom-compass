import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Symptom Compass — Decode Your Health Patterns",
  description: "Discover the hidden patterns controlling your chronic symptoms. 30 days of data, decoded.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-[#0f1117] text-[#e8eaf0]">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DzidzoEduPath — Admissions & Verification",
  description: "Free Zimbabwean school and tertiary admissions guidance with provisional eligibility matching and official candidate verification.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

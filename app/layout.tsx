import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Avni Jain | Software Developer",
  description: "Portfolio of Avni Jain, Computer Science Engineering student and software developer.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

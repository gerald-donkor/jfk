import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BluePipe Pros | Emergency Plumbing Service",
  description:
    "Same-day plumbing repairs, drain cleaning, and water heater service from licensed local plumbers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

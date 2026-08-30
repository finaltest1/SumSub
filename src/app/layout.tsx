import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexum | Make numbers move",
  description: "A focused space for quick arithmetic calculations.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

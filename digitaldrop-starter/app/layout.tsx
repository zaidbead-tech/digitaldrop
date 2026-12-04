import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DigitalDrop",
  description: "Secure digital file delivery for Whop purchases",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

import type { Metadata } from "next";
import { PwaRegister } from "@/components/pwa-register";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Nurture Care Management", template: "%s | Nurture Care Management" },
  description: "Therapeutic care management for Nurture Health & Care",
  applicationName: "Nurture Care",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Nurture Care" },
  formatDetection: { telephone: false },
  icons: { apple: "/pwa/apple-touch-icon.png" },
};

export const viewport = {
  themeColor: "#173a54",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full bg-background text-foreground"><PwaRegister />{children}</body>
    </html>
  );
}

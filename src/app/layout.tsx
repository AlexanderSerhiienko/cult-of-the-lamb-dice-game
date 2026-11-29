import type { Metadata, Viewport } from "next";
import { Courier_Prime, IM_Fell_English, Pirata_One } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { AppShell } from "@/components/layout/app-shell";
import { AuthSessionProvider } from "@/components/providers/auth-session-provider";
import "./globals.css";

const displayFont = Pirata_One({
  variable: "--font-pirata-one",
  weight: "400",
  subsets: ["latin"],
});

const bodyFont = IM_Fell_English({
  variable: "--font-im-fell",
  weight: "400",
  style: "normal",
  subsets: ["latin"],
});

const codeFont = Courier_Prime({
  variable: "--font-courier-prime",
  weight: "700",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Knucklebones",
  description: "A dice duel: match to multiply, mirror to destroy.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#14110e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} ${codeFont.variable}`}>
      <body className="antialiased">
        <AuthSessionProvider>
          <AppShell>{children}</AppShell>
        </AuthSessionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

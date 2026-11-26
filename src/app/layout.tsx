import type { Metadata, Viewport } from "next";
import {
  Anton,
  Bebas_Neue,
  Plus_Jakarta_Sans,
  Noto_Sans_Ethiopic,
} from "next/font/google";
import "./globals.css";
import AppChrome from "@/components/AppChrome";
import { getCurrentUser } from "@/lib/auth";

const display = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
});

const condensed = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-condensed",
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
});

const ethiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-ethiopic",
});

export const metadata: Metadata = {
  title: "ETFC – Ethiopian Fight Championship | Official Website",
  description:
    "Ethiopian Fighting Championship (ETFC) – Ethiopia's professional MMA, Boxing and Muay Thai promotion.",
  openGraph: {
    siteName: "ETFC – Ethiopian Fight Championship",
    title: "ETFC – Ethiopian Fight Championship | Official Website",
    description:
      "Ethiopian Fighting Championship (ETFC) – Ethiopia's professional MMA, Boxing and Muay Thai promotion.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  return (
    <html lang="en">
      <body
        className={`${display.variable} ${condensed.variable} ${body.variable} ${ethiopic.variable} antialiased`}
      >
        <AppChrome
          user={user ? { name: user.name, role: user.role } : null}
        >
          {children}
        </AppChrome>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { outfit } from "./fonts";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOULIVA",
  description: "SOULIVA - Home Living",
  icons:{
    icon: "/favicon.svg",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="antialiased bg-SOULbeige">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}

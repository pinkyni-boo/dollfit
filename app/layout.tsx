import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { CurtainIntroGateway } from "@/components/ui/curtain-intro-gateway";

const bodyFont = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "vietnamese"],
});

const headingFont = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "DollFit",
  description: "DollFit mua 1 alpha local UI scaffold",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${bodyFont.variable} ${headingFont.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[var(--background)] text-[var(--foreground)]">
        <CurtainIntroGateway>{children}</CurtainIntroGateway>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { DM_Sans, Orbitron } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const display = Orbitron({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Overcast — Video Classroom",
  description: "Join your cohort. Powered by Daily.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-black font-[family-name:var(--font-body)] text-zinc-200 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

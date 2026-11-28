import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AFOSOP | Real SSB Mentorship by Lt Col Ganesh Sir",
    template: "%s | AFOSOP",
  },
  description:
    "Armed Forces Officers Selection Oriented Programme (AFOSOP) led by Lt Col Ganesh Sir. Strict on standards, friendly in mentorship, and appreciated by DRDO & DIPR for real, template-free SSB training.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F2F3EA] text-[#243B2E] font-sans selection:bg-[#EABF35] selection:text-[#243B2E]">
        {children}
      </body>
    </html>
  );
}

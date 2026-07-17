import type { Metadata } from "next";
import { Onest, Geist_Mono } from "next/font/google";
import dynamic from "next/dynamic";
import './globals.css';
import './styles/custom.css';
// ✅ Dynamic import
const ClientNavbar = dynamic(
  () => import("@/app/components/Navbar")
);

// ✅ Onest Font
const onest = Onest({
  subsets: ["latin"],
  weight: [
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
  ],
  display: "swap",
  variable: "--font-onest",
});

// ✅ Geist Mono (optional, for code blocks)
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Blackstone AI",
  description: "Hospitality Intelligence Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${onest.variable} ${geistMono.variable}`}
    >
      <body className={`${onest.className} antialiased`}>
        <ClientNavbar />
        {children}
      </body>
    </html>
  );
}
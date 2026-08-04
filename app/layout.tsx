import type { Metadata } from "next";
import "./globals.css";
import WelcomeOverlay from "@/components/WelcomeOverlay";

export const metadata: Metadata = {
  title: "EduFinder AI — O'quv markazlarini sun'iy intellekt yordamida toping",
  description:
    "O'zbekistondagi xususiy o'quv markazlarini qidiring, taqqoslang va sun'iy intellekt yordamida o'zingizga mosini tanlang.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <WelcomeOverlay />
        {children}
      </body>
    </html>
  );
}

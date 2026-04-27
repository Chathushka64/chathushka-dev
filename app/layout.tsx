import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chathushka Madhusanka | Full-Stack Developer",
  description:
    "Portfolio of Chathushka Madhusanka — Information Technology undergraduate at University of Colombo, specializing in full-stack web development with Java, Spring Boot, and the MERN stack.",
  keywords: [
    "Chathushka Madhusanka",
    "Full Stack Developer",
    "MERN Stack",
    "Spring Boot",
    "React",
    "Sri Lanka",
  ],
  authors: [{ name: "Chathushka Madhusanka" }],
  openGraph: {
    title: "Chathushka Madhusanka | Full-Stack Developer",
    description:
      "IT undergraduate & full-stack developer passionate about building exceptional digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      style={{ scrollBehavior: "smooth" }}
    >
      <body>{children}</body>
    </html>
  );
}

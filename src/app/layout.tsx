import type { Metadata, Viewport } from "next";
import "./fonts.css";
import "./globals.css";

const SITE_URL = "https://rahul-portfolio-krhj.onrender.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "R Rahul — MERN Stack Developer",
  description:
    "R Rahul is a MERN Stack Developer from Trichy, India, building responsive full-stack web apps with MongoDB, Express.js, React.js and Node.js.",
  applicationName: "R Rahul — Portfolio",
  authors: [{ name: "R Rahul" }],
  keywords: [
    "R Rahul",
    "MERN Stack Developer",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Full Stack Developer",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    title: "R Rahul — MERN Stack Developer",
    description:
      "Responsive full-stack web apps with MongoDB, Express.js, React.js and Node.js. Three deployed projects.",
    siteName: "R Rahul — Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "R Rahul — MERN Stack Developer",
    description:
      "Responsive full-stack web apps with MongoDB, Express.js, React.js and Node.js. Three deployed projects.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050304",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

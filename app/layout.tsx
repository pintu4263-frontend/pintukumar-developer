import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pintu Kumar — Full Stack Developer",
  description:
    "Full Stack Developer specializing in React.js, Next.js, Node.js & MongoDB. Building fast, scalable web apps. Open to remote roles globally.",
  keywords: [
    "Pintu Kumar",
    "Full Stack Developer",
    "React.js",
    "Next.js",
    "Node.js",
    "MongoDB",
    "AWS",
    "Remote Developer",
    "India",
  ],
  authors: [{ name: "Pintu Kumar" }],
  openGraph: {
    title: "Pintu Kumar — Full Stack Developer",
    description:
      "Full Stack Developer | React · Next.js · Node.js · AWS | Open to Remote",
    url: "https://pintukumar-developer.vercel.app",
    siteName: "Pintu Kumar Portfolio",
    type: "website",
    images: [
      {
        url: "https://pintukumar-developer.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Pintu Kumar — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pintu Kumar — Full Stack Developer",
    description:
      "Full Stack Developer | React · Next.js · Node.js · AWS | Open to Remote",
    images: ["https://pintukumar-developer.vercel.app/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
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
    type: "website",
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

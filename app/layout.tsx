import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShotCraft — Free Screenshot Beautifier",
  description:
    "Make your screenshots look amazing. Add beautiful backgrounds, device frames, and shadows. Export as PNG. Free forever, no sign-up.",
  keywords: ["screenshot", "beautifier", "mockup", "design tool", "free"],
  openGraph: {
    title: "ShotCraft — Free Screenshot Beautifier",
    description: "Make your screenshots look amazing. Free forever.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}

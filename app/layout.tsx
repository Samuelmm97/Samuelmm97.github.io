import type { Metadata } from "next";
import { absolutePublicUrl, publicPath, SITE_URL } from "./lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Samuel Menaged | Senior Software Engineer",
  description:
    "Samuel Menaged's software engineering work across connected TV, backend systems, test automation, applied AI, and local infrastructure.",
  openGraph: {
    title: "Samuel Menaged | Senior Software Engineer",
    description:
      "Connected TV delivery, platform integrations, test systems, applied AI, and local infrastructure.",
    type: "website",
    images: [
      {
        url: absolutePublicUrl("/og.png"),
        width: 1200,
        height: 630,
        alt: "Samuel Menaged portfolio overview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Samuel Menaged | Senior Software Engineer",
    description:
      "Connected TV delivery, platform integrations, test systems, applied AI, and local infrastructure.",
    images: [absolutePublicUrl("/og.png")],
  },
  icons: {
    icon: publicPath("/favicon.svg"),
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

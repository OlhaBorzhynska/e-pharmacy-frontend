import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SharedLayout from "@/components/SharedLayout/SharedLayout";
import Provider from "@/redux/Provider";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://e-pharmacy-frontend-psi.vercel.app"),

  title: {
    default: "E-Pharmacy",
    template: "%s | E-Pharmacy",
  },

  description:
    "Your medication delivered. Say goodbye to all your healthcare worries with us.",

  openGraph: {
    title: "E-Pharmacy",
    description:
      "Your medication delivered. Say goodbye to all your healthcare worries with us.",
    url: "/",
    siteName: "E-Pharmacy",
    type: "website",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "E-Pharmacy - Your medication delivered",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "E-Pharmacy",
    description:
      "Your medication delivered. Say goodbye to all your healthcare worries with us.",
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <Provider>
          <SharedLayout>{children}</SharedLayout>
        </Provider>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}

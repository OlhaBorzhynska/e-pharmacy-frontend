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
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "E-Pharmacy",
    template: "%s | E-Pharmacy",
  },
  description:
    "Your medication delivered. Say goodbye to all your healthcare worries with us.",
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

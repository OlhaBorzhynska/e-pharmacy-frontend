"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import css from "./SharedLayout.module.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

interface SharedLayoutProps {
  children: ReactNode;
}

const SharedLayout = ({ children }: SharedLayoutProps) => {
  const pathname = usePathname();

  const isAuthPage = pathname === "/register" || pathname === "/login";

  if (isAuthPage) {
    return (
      <div className={css.authContainer}>
        <header className={css.authHeader}>
          <div className="container">
            <Link href="/" className={css.logo}>
              <Image
                src="/icons/logo.png"
                alt="E-Pharmacy logo"
                width={32}
                height={32}
              />
              <span>E-Pharmacy</span>
            </Link>
          </div>
        </header>

        <main className={css.authMain}>{children}</main>
      </div>
    );
  }

  return (
    <div className={css.container}>
      <Header />
      <main className={css.main}>{children}</main>
      <Footer />
    </div>
  );
};

export default SharedLayout;

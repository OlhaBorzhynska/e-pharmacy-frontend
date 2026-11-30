import type { ReactNode } from "react";
import css from "./SharedLayout.module.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

interface SharedLayoutProps {
  children: ReactNode;
}

const SharedLayout = ({ children }: SharedLayoutProps) => {
  return (
    <div className={css.container}>
      <Header />
      <main className={css.main}>{children}</main>
      <Footer />
    </div>
  );
};

export default SharedLayout;

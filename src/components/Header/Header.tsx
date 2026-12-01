"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

import css from "./Header.module.css";

interface HeaderProps {
  isAuthenticated?: boolean;
  userName?: string;
  onLogout?: () => void;
}

const Header = ({
  isAuthenticated = false,
  userName = "",
  onLogout,
}: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHomePage = pathname === "/" || pathname === "/home";

  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = () => {
    closeMenu();
    onLogout?.();
  };

  const getLinkClass = (href: string) => {
    const isActive =
      pathname === href || (href === "/" && pathname === "/home");

    return isActive ? `${css.navLink} ${css.activeLink}` : css.navLink;
  };

  const userInitial = userName.trim().charAt(0).toUpperCase();

  return (
    <header
      className={`${css.header} ${
        isHomePage ? css.homeHeader : css.innerHeader
      }`}
    >
      <div className="container">
        <div className={css.headerContent}>
          <Link href="/" className={css.logo} onClick={closeMenu}>
            <Image
              src="/icons/logo.png"
              alt="E-Pharmacy logo"
              width={32}
              height={32}
              className={css.logoImage}
            />

            <span className={css.logoText}>E-Pharmacy</span>
          </Link>

          <div className={css.headerActions}>
            {isAuthenticated && (
              <>
                <Link
                  href="/cart"
                  className={css.cartButton}
                  aria-label="Shopping cart"
                >
                  <svg className={css.cartIcon} aria-hidden="true">
                    <use href="/icons/sprite.svg#icon-shopping-cart" />
                  </svg>
                </Link>

                <span className={css.userAvatar} title={userName}>
                  {userInitial || "U"}
                </span>
              </>
            )}

            <button
              type="button"
              className={css.menuButton}
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              <svg className={css.menuIcon} aria-hidden="true">
                <use
                  href={
                    isMenuOpen
                      ? "/icons/sprite.svg#icon-close-btn"
                      : "/icons/sprite.svg#icon-menu-btn"
                  }
                />
              </svg>
            </button>
          </div>

          {isMenuOpen && (
            <button
              type="button"
              className={css.backdrop}
              onClick={closeMenu}
              aria-label="Close menu"
            />
          )}

          <div
            id="mobile-navigation"
            className={`${css.menu} ${isMenuOpen ? css.menuOpen : ""}`}
          >
            <button
              type="button"
              className={css.closeMenuButton}
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <svg className={css.closeMenuIcon} aria-hidden="true">
                <use href="/icons/sprite.svg#icon-close-btn" />
              </svg>
            </button>

            <nav className={css.navigation}>
              <ul className={css.navList}>
                <li>
                  <Link
                    href="/"
                    className={getLinkClass("/")}
                    onClick={closeMenu}
                  >
                    Home
                  </Link>
                </li>

                <li>
                  <Link
                    href="/medicine-store"
                    className={getLinkClass("/medicine-store")}
                    onClick={closeMenu}
                  >
                    Medicine store
                  </Link>
                </li>

                <li>
                  <Link
                    href="/medicine"
                    className={getLinkClass("/medicine")}
                    onClick={closeMenu}
                  >
                    Medicine
                  </Link>
                </li>
              </ul>
            </nav>

            <div className={css.authLinks}>
              {isAuthenticated ? (
                <button
                  type="button"
                  className={css.logoutButton}
                  onClick={handleLogout}
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    href="/register"
                    className={css.registerLink}
                    onClick={closeMenu}
                  >
                    Register
                  </Link>

                  <Link
                    href="/login"
                    className={css.loginLink}
                    onClick={closeMenu}
                  >
                    Login
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

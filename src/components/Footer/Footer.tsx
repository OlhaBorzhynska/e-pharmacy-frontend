import Link from "next/link";
import Image from "next/image";

import css from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={css.footer}>
      <div className="container">
        <div className={css.footerContent}>
          <div className={css.footerInfo}>
            <Link href="/" className={css.logo}>
              <Image
                src="/icons/logo.svg"
                alt="E-Pharmacy logo"
                width={32}
                height={32}
                className={css.logoIcon}
              />

              <span className={css.logoText}>E-Pharmacy</span>
            </Link>

            <p className={css.description}>
              Get the medicine to help you feel better, get back to your active
              life, and enjoy every moment.
            </p>
          </div>

          <div className={css.footerLinks}>
            <nav className={css.footerNavigation}>
              <ul className={css.footerNavList}>
                <li>
                  <Link href="/">Home</Link>
                </li>

                <li>
                  <Link href="/medicine-store">Medicine store</Link>
                </li>

                <li>
                  <Link href="/medicine">Medicine</Link>
                </li>
              </ul>
            </nav>

            <div className={css.socialMedia}>
              <ul className={css.socialList}>
                <li>
                  <a
                    href="https://www.facebook.com/goITclub/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <svg className={css.socialIcon} aria-hidden="true">
                      <use href="/icons/sprite.svg#icon-facebook" />
                    </svg>
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.instagram.com/goitclub/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <svg className={css.socialIcon} aria-hidden="true">
                      <use href="/icons/sprite.svg#icon-instagram" />
                    </svg>
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.youtube.com/c/GoIT"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                  >
                    <svg className={css.socialIcon} aria-hidden="true">
                      <use href="/icons/sprite.svg#icon-youtube" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className={css.footerBottom}>
          <p className={css.copyright}>
            © E-Pharmacy 2023. All Rights Reserved
          </p>

          <div className={css.legalLinks}>
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import Image from "next/image";
import Link from "next/link";

import css from "./AddPharmacySection.module.css";

const features = [
  "Take user orders form online",
  "Create your shop profile",
  "Manage your store",
  "Get more orders",
  "Storage shed",
];

const AddPharmacySection = () => {
  return (
    <section className={css.section}>
      <div className="container">
        {/* Promo banner */}
        <div className={css.promo}>
          <div className={css.content}>
            <h2 className={css.title}>Add your local pharmacy online now</h2>

            <p className={css.description}>
              Enjoy the convenience of having your prescriptions filled from
              home by connecting with your community pharmacy through our online
              platform.
            </p>

            <Link className={css.button} href="/medicine-store">
              Buy medicine
            </Link>
          </div>

          <div className={css.imageWrapper}>
            <picture>
              <source
                media="(min-width: 1440px)"
                srcSet="/images/promo-desktop.png"
              />
              <source
                media="(min-width: 768px)"
                srcSet="/images/promo-tablet.png"
              />
              <Image
                className={css.image}
                src="/images/promo-mobile.png"
                alt="Online pharmacy"
                fill
                sizes="(min-width: 1440px) 50vw, 100vw"
              />
            </picture>
          </div>
        </div>
      </div>

      <div className={css.features}>
        <div className={css.track}>
          {[0, 1].map((copy) => (
            <ul
              className={css.featuresList}
              key={copy}
              aria-hidden={copy === 1}
            >
              {features.map((feature) => (
                <li className={css.feature} key={feature}>
                  <svg className={css.icon} aria-hidden="true">
                    <use href="/icons/sprite.svg#icon-lightning" />
                  </svg>

                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AddPharmacySection;

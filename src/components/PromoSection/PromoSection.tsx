"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { getNearestStores } from "@/services/stores/storesApi";
import type { Store } from "@/types/store";
import Loader from "@/components/Loader/Loader";

import css from "./PromoSection.module.css";

const banners = [
  {
    id: 1,
    title: "Huge Sale",
    value: "70%",
    buttonText: "Shop now",
    href: "/medicine",
  },
  {
    id: 2,
    title: "Secure delivery",
    value: "100%",
    buttonText: "Read more",
    href: "/medicine-store",
  },
  {
    id: 3,
    title: "Off",
    value: "35%",
    buttonText: "Shop now",
    href: "/medicine",
  },
];

const PromoSection = () => {
  const [stores, setStores] = useState<Store[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const data = await getNearestStores();
        setStores(data.data.stores);
      } catch {
        setError("Unable to load medicine stores. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchStores();
  }, []);

  return (
    <section className={css.section}>
      <div className="container">
        <ul className={css.bannersList}>
          {banners.map(({ id, title, value, buttonText, href }) => (
            <li className={css.banner} key={id}>
              <div className={css.bannerContent}>
                <span className={css.number}>{id}</span>

                <h3 className={css.bannerTitle}>{title}</h3>
              </div>
              <div className={css.bannerContentActive}>
                <p className={css.bannerValue}>{value}</p>

                <Link className={css.bannerButton} href={href}>
                  {buttonText}
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <div className={css.storesSection}>
          <div className={css.storesHeader}>
            <h2 className={css.title}>Your Nearest Medicine Store</h2>

            <p className={css.description}>
              Search for Medicine, Filter by your location
            </p>
          </div>

          {isLoading && (
            <div className={css.loaderWrapper}>
              <Loader />
            </div>
          )}

          {error && <p className="statusMessage">{error}</p>}

          {!isLoading && !error && stores.length === 0 && (
            <p className="statusMessage">No medicine stores found.</p>
          )}

          {!isLoading && !error && stores.length > 0 && (
            <ul className={css.storesList}>
              {stores.slice(0, 6).map((store) => {
                const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${store.address}, ${store.city}`,
                )}`;

                return (
                  <li key={store._id}>
                    <a
                      className={css.storeCard}
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className={css.decoration} aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </span>

                      <div className={css.storeCardHeader}>
                        <h3 className={css.storeName}>{store.name}</h3>

                        <div className={css.storeMeta}>
                          <div className={css.storeRating}>
                            <svg className={css.ratingIcon}>
                              <use href="/icons/sprite.svg#icon-Star" />
                            </svg>
                            <span>{store.rating}</span>
                          </div>

                          <span
                            className={`${css.storeStatus} ${
                              store.status === "OPEN" ? css.open : css.close
                            }`}
                          >
                            {store.status}
                          </span>
                        </div>
                      </div>

                      <div className={css.storeDetails}>
                        <p className={css.storeInfo}>
                          <svg className={css.infoIcon}>
                            <use href="/icons/sprite.svg#icon-map-pin" />
                          </svg>
                          <span>
                            {store.address}, {store.city}
                          </span>
                        </p>

                        <p className={css.storeInfo}>
                          <svg className={css.infoIcon}>
                            <use href="/icons/sprite.svg#icon-phone" />
                          </svg>
                          <span>{store.phone}</span>
                        </p>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default PromoSection;

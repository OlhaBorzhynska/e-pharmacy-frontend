"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { getNearestStores } from "@/services/stores/storesApi";
import type { Store } from "@/types/store";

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
        {/* Promo banners */}
        <ul className={css.bannersList}>
          {banners.map(({ id, title, value, buttonText, href }) => (
            <li className={css.banner} key={id}>
              <span className={css.number}>{id}</span>

              <div className={css.bannerContent}>
                <h3 className={css.bannerTitle}>{title}</h3>
                <p className={css.bannerValue}>{value}</p>
              </div>

              <Link className={css.bannerButton} href={href}>
                {buttonText}
              </Link>
            </li>
          ))}
        </ul>

        {/* Medicine stores */}
        <div className={css.storesSection}>
          <div className={css.storesHeader}>
            <h2 className={css.title}>Your Nearest Medicine Store</h2>

            <p className={css.description}>
              Search for Medicine, Filter by your location
            </p>
          </div>

          {isLoading && <p>Loading stores...</p>}

          {error && <p>{error}</p>}

          {!isLoading && !error && stores.length === 0 && (
            <p>No medicine stores found.</p>
          )}

          {!isLoading && !error && stores.length > 0 && (
            <ul className={css.storesList}>
              {stores.slice(0, 6).map((store) => (
                <li key={store._id}>
                  <Link className={css.storeCard} href="/medicine-store">
                    <h3 className={css.storeName}>{store.name}</h3>

                    <p className={css.storeAddress}>
                      {store.address}, {store.city}
                    </p>

                    <p className={css.storePhone}>{store.phone}</p>

                    <span
                      className={`${css.storeStatus} ${
                        store.status === "OPEN" ? css.open : css.close
                      }`}
                    >
                      {store.status}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default PromoSection;

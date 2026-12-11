"use client";

import { useEffect, useState } from "react";

import { getStores } from "@/services/stores/storesApi";
import type { Store } from "@/types/store";

import css from "./MedicineStorePage.module.css";
import Loader from "@/components/Loader/Loader";

const MedicineStorePage = () => {
  const [stores, setStores] = useState<Store[]>([]);
  const [limit, setLimit] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const desktopMedia = window.matchMedia("(min-width: 1440px)");

    const updateLimit = () => {
      setLimit(desktopMedia.matches ? 9 : 8);
    };

    updateLimit();

    desktopMedia.addEventListener("change", updateLimit);

    return () => {
      desktopMedia.removeEventListener("change", updateLimit);
    };
  }, []);

  useEffect(() => {
    if (limit === null) return;

    let isActive = true;

    const fetchStores = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await getStores({ limit });

        if (isActive) {
          setStores(response.data.stores);
        }
      } catch {
        if (isActive) {
          setError("Unable to load medicine stores. Please try again later.");
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    fetchStores();

    return () => {
      isActive = false;
    };
  }, [limit]);

  return (
    <div className={css.page}>
      <div className="container">
        <h1 className={css.title}>Medicine store</h1>

        {isLoading && (
          <div className={css.loaderWrapper}>
            <Loader size="large" color="green" />
          </div>
        )}

        {!isLoading && error && <p className="statusMessage">{error}</p>}

        {!isLoading && !error && stores.length === 0 && (
          <p className="statusMessage">No medicine stores found.</p>
        )}

        {!isLoading && !error && stores.length > 0 && (
          <ul className={css.storesList}>
            {stores.map((store) => {
              const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${store.address}, ${store.city}`,
              )}`;

              return (
                <li className={css.storeCard} key={store._id}>
                  <span className={css.decoration} aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>

                  <h2 className={css.storeName}>{store.name}</h2>

                  <p className={css.storeAddress}>
                    <svg className={css.infoIcon}>
                      <use href="/icons/sprite.svg#icon-map-pin" />
                    </svg>
                    <span>
                      {store.address}, {store.city}
                    </span>
                  </p>

                  <p className={css.storePhone}>
                    <svg className={css.infoIcon}>
                      <use href="/icons/sprite.svg#icon-phone" />
                    </svg>
                    <span>{store.phone}</span>
                  </p>

                  <div className={css.cardFooter}>
                    <a
                      className={css.visitButton}
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit Store
                    </a>

                    <div className={css.storeRating}>
                      <svg className={css.ratingIcon}>
                        <use href="/icons/sprite.svg#icon-Star" />
                      </svg>
                      <span>{store.rating}</span>
                    </div>

                    <span
                      className={`${css.status} ${
                        store.status === "OPEN"
                          ? css.statusOpen
                          : css.statusClose
                      }`}
                    >
                      {store.status}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

export default MedicineStorePage;

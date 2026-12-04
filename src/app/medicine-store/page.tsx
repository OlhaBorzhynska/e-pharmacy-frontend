"use client";

import { useEffect, useState } from "react";

import { getStores } from "@/services/stores/storesApi";
import type { Store } from "@/types/store";

import css from "./MedicineStorePage.module.css";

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

        {isLoading && <p className={css.message}>Loading medicine stores...</p>}

        {!isLoading && error && <p className={css.message}>{error}</p>}

        {!isLoading && !error && stores.length === 0 && (
          <p className={css.message}>No medicine stores found.</p>
        )}

        {!isLoading && !error && stores.length > 0 && (
          <ul className={css.storesList}>
            {stores.map((store) => {
              const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${store.address}, ${store.city}`,
              )}`;

              return (
                <li className={css.storeCard} key={store._id}>
                  <h2 className={css.storeName}>{store.name}</h2>

                  <address className={css.storeAddress}>
                    {store.address}, {store.city}
                  </address>

                  <a className={css.storePhone} href={`tel:${store.phone}`}>
                    {store.phone}
                  </a>

                  <div className={css.cardFooter}>
                    <span
                      className={`${css.status} ${
                        store.status === "OPEN"
                          ? css.statusOpen
                          : css.statusClose
                      }`}
                    >
                      {store.status}
                    </span>

                    <div
                      className={css.rating}
                      aria-label={`Rating: ${store.rating} out of 5`}
                    >
                      {Array.from({ length: 5 }, (_, index) => (
                        <span
                          className={
                            index < Math.round(store.rating)
                              ? css.starFilled
                              : css.star
                          }
                          key={index}
                          aria-hidden="true"
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    className={css.visitButton}
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit Store
                  </a>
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

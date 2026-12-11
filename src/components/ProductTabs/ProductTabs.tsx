"use client";

import { useEffect, useState } from "react";
import { getProductReviews } from "@/services/products/productsApi";
import type {
  DescriptionBlock,
  ProductReview,
  ProductReviewsResponse,
} from "@/types/product";
import css from "./ProductTabs.module.css";
import Loader from "@/components/Loader/Loader";

interface ProductTabsProps {
  productId: string;
  description: DescriptionBlock[];
}

type Tab = "description" | "reviews";

export default function ProductTabs({
  productId,
  description,
}: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<Tab>("description");
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (activeTab !== "reviews") return;

    let isActive = true;

    const fetchReviews = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response: ProductReviewsResponse =
          await getProductReviews(productId);

        if (!isActive) return;

        setReviews(response.data.reviews);
      } catch (error) {
        if (!isActive) return;

        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
        );
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    fetchReviews();

    return () => {
      isActive = false;
    };
  }, [activeTab, productId]);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  return (
    <section className={css.tabsSection}>
      <div className={css.tabs} role="tablist" aria-label="Product information">
        <button
          type="button"
          role="tab"
          id="description-tab"
          aria-selected={activeTab === "description"}
          aria-controls="description-panel"
          className={`${css.tab} ${
            activeTab === "description" ? css.activeTab : ""
          }`}
          onClick={() => setActiveTab("description")}
        >
          Description
        </button>

        <button
          type="button"
          role="tab"
          id="reviews-tab"
          aria-selected={activeTab === "reviews"}
          aria-controls="reviews-panel"
          className={`${css.tab} ${
            activeTab === "reviews" ? css.activeTab : ""
          }`}
          onClick={() => setActiveTab("reviews")}
        >
          Reviews
        </button>
      </div>

      {activeTab === "description" && (
        <div
          className={css.description}
          id="description-panel"
          role="tabpanel"
          aria-labelledby="description-tab"
        >
          {description.map((block, index) => (
            <div
              className={css.descriptionBlock}
              key={`${block.title}-${index}`}
            >
              {block.text && (
                <p className={css.descriptionText}>
                  <span className={css.descriptionTitle}>{block.title}: </span>
                  {block.text}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === "reviews" && (
        <div
          className={css.reviews}
          id="reviews-panel"
          role="tabpanel"
          aria-labelledby="reviews-tab"
        >
          {isLoading ? (
            <div className={css.loaderWrapper}>
              <Loader />
            </div>
          ) : error ? (
            <p className="statusMessage">{error}</p>
          ) : reviews.length === 0 ? (
            <p className="statusMessage">There are no reviews yet.</p>
          ) : (
            <ul className={css.reviewsList}>
              {reviews.map((review) => (
                <li className={css.reviewItem} key={review._id}>
                  <div className={css.reviewHeader}>
                    <div className={css.reviewerInfo}>
                      <div className={css.avatar} aria-hidden="true">
                        <svg className={css.icon} aria-hidden="true">
                          <use href="/icons/sprite.svg#icon-contact" />
                        </svg>
                      </div>

                      <div className={css.reviewerDetails}>
                        <h3 className={css.reviewerName}>{review.name}</h3>

                        <time
                          className={css.reviewDate}
                          dateTime={review.createdAt}
                        >
                          {formatDate(review.createdAt)}
                        </time>
                      </div>
                    </div>

                    <div
                      className={css.reviewRating}
                      aria-label={`Rating: ${review.rating} out of 5`}
                    >
                      <span className={css.mobileRating} aria-hidden="true">
                        <svg>
                          <use href="/icons/sprite.svg#icon-Star" />
                        </svg>{" "}
                        <span>{review.rating}</span>
                      </span>

                      <span className={css.desktopRating} aria-hidden="true">
                        {Array.from({ length: 5 }, (_, index) => (
                          <span
                            key={index}
                            className={
                              index < review.rating
                                ? css.filledStar
                                : css.emptyStar
                            }
                          >
                            <svg>
                              <use href="/icons/sprite.svg#icon-Star" />
                            </svg>
                          </span>
                        ))}
                        <span className={css.numberRating}>
                          {review.rating}
                        </span>
                      </span>
                    </div>
                  </div>

                  <p className={css.reviewText}>{review.testimonial}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}

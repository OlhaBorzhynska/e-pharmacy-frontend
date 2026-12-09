"use client";

import { useEffect, useState } from "react";

import { getProductReviews } from "@/services/products/productsApi";
import type {
  DescriptionBlock,
  ProductReview,
  ProductReviewsResponse,
} from "@/types/product";

import css from "./ProductTabs.module.css";

interface ProductTabsProps {
  productId: string;
  description: DescriptionBlock[];
}

type Tab = "description" | "reviews";

const REVIEWS_PER_PAGE = 3;

export default function ProductTabs({
  productId,
  description,
}: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<Tab>("description");
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (activeTab !== "reviews") return;

    let isActive = true;

    const fetchReviews = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response: ProductReviewsResponse = await getProductReviews(
          productId,
          {
            page: currentPage,
            limit: REVIEWS_PER_PAGE,
          },
        );

        if (!isActive) return;

        setReviews(response.data.reviews);
        setCurrentPage(response.currentPage);
        setTotalPages(response.totalPages);
        setTotalReviews(response.totalReviews);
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
  }, [activeTab, currentPage, productId]);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;

    setCurrentPage(page);
  };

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
              <h3 className={css.descriptionTitle}>{block.title}</h3>

              {block.text && (
                <p className={css.descriptionText}>{block.text}</p>
              )}

              {block.sections.length > 0 && (
                <div className={css.descriptionSections}>
                  {block.sections.map((section, sectionIndex) => (
                    <div
                      className={css.descriptionItem}
                      key={`${section.title}-${sectionIndex}`}
                    >
                      <h4 className={css.sectionTitle}>{section.title}</h4>
                      <p className={css.descriptionText}>{section.text}</p>
                    </div>
                  ))}
                </div>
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
            <p className={css.statusMessage}>Loading reviews...</p>
          ) : error ? (
            <p className={css.errorMessage}>{error}</p>
          ) : reviews.length === 0 ? (
            <p className={css.statusMessage}>There are no reviews yet.</p>
          ) : (
            <>
              <ul className={css.reviewsList}>
                {reviews.map((review) => (
                  <li className={css.reviewItem} key={review._id}>
                    <div className={css.reviewHeader}>
                      <h3 className={css.reviewerName}>{review.name}</h3>
                      <time
                        className={css.reviewDate}
                        dateTime={review.createdAt}
                      >
                        {formatDate(review.createdAt)}
                      </time>
                    </div>

                    <div
                      className={css.reviewRating}
                      aria-label={`Rating: ${review.rating} out of 5`}
                    >
                      {Array.from({ length: 5 }, (_, index) => (
                        <span
                          key={index}
                          className={
                            index < review.rating
                              ? css.filledStar
                              : css.emptyStar
                          }
                          aria-hidden="true"
                        >
                          ★
                        </span>
                      ))}
                    </div>

                    <p className={css.reviewText}>{review.testimonial}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </section>
  );
}

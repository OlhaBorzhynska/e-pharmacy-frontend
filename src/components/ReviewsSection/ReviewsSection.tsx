"use client";

import { useEffect, useState } from "react";
import { getCustomerReviews } from "@/services/reviews/reviewsApi";
import type { CustomerReview } from "@/types/review";
import Loader from "@/components/Loader/Loader";
import css from "./ReviewsSection.module.css";

const ReviewsSection = () => {
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await getCustomerReviews();
        setReviews(response.data.reviews.slice(0, 3));
      } catch {
        setError("Unable to load reviews. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchReviews();
  }, []);

  return (
    <section className={css.section}>
      <div className="container">
        <div className={css.header}>
          <h2 className={css.title}>Reviews</h2>
          <p className={css.description}>
            Search for Medicine, Filter by your location
          </p>
        </div>

        {isLoading && (
          <div className={css.loaderWrapper}>
            <Loader />
          </div>
        )}

        {!isLoading && error && <p className="statusMessage">{error}</p>}

        {!isLoading && !error && reviews.length === 0 && (
          <p className="statusMessage">No reviews yet.</p>
        )}

        {!isLoading && !error && reviews.length > 0 && (
          <ul className={css.reviewsList}>
            {reviews.map((review, index) => (
              <li
                className={`${css.reviewCard} ${css[`reviewCard${index + 1}`]}`}
                key={review._id}
              >
                <div className={css.avatar} aria-hidden="true">
                  <svg className={css.icon} aria-hidden="true">
                    <use href="/icons/sprite.svg#icon-contact" />
                  </svg>
                </div>

                <h3 className={css.name}>{review.name}</h3>

                <p className={css.testimonial}>{review.testimonial}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default ReviewsSection;

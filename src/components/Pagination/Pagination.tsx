"use client";

import css from "./Pagination.module.css";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  visibleCount: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  visibleCount,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const startPage = Math.min(
    Math.max(currentPage - Math.floor(visibleCount / 2), 1),
    totalPages - visibleCount + 1,
  );

  const visiblePages = Array.from(
    { length: Math.min(visibleCount, totalPages) },
    (_, index) => startPage + index,
  );

  return (
    <nav className={css.pagination} aria-label="Pagination">
      <div className={css.arrowGroup}>
        <button
          className={css.paginationButton}
          type="button"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          aria-label="First page"
        >
          <svg width="16" height="16" aria-hidden="true">
            <use href="/icons/sprite.svg#icon-chevron-double-left" />
          </svg>
        </button>

        <button
          className={css.paginationButton}
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
        >
          <svg width="16" height="16" aria-hidden="true">
            <use href="/icons/sprite.svg#icon-chevron-left" />
          </svg>
        </button>
      </div>

      <div className={css.pageNumbers}>
        {visiblePages.map((page) => (
          <button
            key={page}
            className={`${css.paginationButton} ${css.pageButton} ${
              page === currentPage ? css.activePage : ""
            }`}
            type="button"
            onClick={() => onPageChange(page)}
            disabled={page === currentPage}
            aria-current={page === currentPage ? "page" : undefined}
          >
            {page}
          </button>
        ))}

        {totalPages > 3 && (
          <span className={css.paginationEllipsis} aria-hidden="true">
            ...
          </span>
        )}
      </div>

      <div className={css.arrowGroup}>
        <button
          className={css.paginationButton}
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >
          <svg
            className={css.rotatedArrow}
            width="16"
            height="16"
            aria-hidden="true"
          >
            <use href="/icons/sprite.svg#icon-chevron-left" />
          </svg>
        </button>

        <button
          className={css.paginationButton}
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          aria-label="Last page"
        >
          <svg
            className={css.rotatedArrow}
            width="16"
            height="16"
            aria-hidden="true"
          >
            <use href="/icons/sprite.svg#icon-chevron-double-left" />
          </svg>
        </button>
      </div>
    </nav>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import css from "./MedicineFilters.module.css";

const PRODUCT_CATEGORIES = [
  "Medicine",
  "Heart",
  "Head",
  "Hand",
  "Leg",
  "Dental Care",
  "Skin Care",
];

interface MedicineFiltersProps {
  searchQuery: string;
  selectedCategory: string;
  isLoading: boolean;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onFilter: () => void;
}

export default function MedicineFilters({
  searchQuery,
  selectedCategory,
  isLoading,
  onSearchChange,
  onCategoryChange,
  onFilter,
}: MedicineFiltersProps) {
  const [isSelectOpen, setIsSelectOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const selectRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isSelectOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setIsSelectOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSelectOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isSelectOpen]);

  useEffect(() => {
    if (!isSelectOpen) return;

    const options =
      selectRef.current?.querySelectorAll<HTMLButtonElement>('[role="option"]');

    options?.[activeIndex]?.focus();
  }, [isSelectOpen, activeIndex]);

  const handleSelectOpen = () => {
    const selectedIndex = PRODUCT_CATEGORIES.indexOf(selectedCategory);

    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setIsSelectOpen((prev) => !prev);
  };

  const handleCategorySelect = (category: string) => {
    onCategoryChange(category);
    setIsSelectOpen(false);
    triggerRef.current?.focus();
  };

  const handleOptionKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      nextIndex = (index + 1) % PRODUCT_CATEGORIES.length;
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      nextIndex =
        (index - 1 + PRODUCT_CATEGORIES.length) % PRODUCT_CATEGORIES.length;
    } else if (event.key === "Home") {
      event.preventDefault();
      nextIndex = 0;
    } else if (event.key === "End") {
      event.preventDefault();
      nextIndex = PRODUCT_CATEGORIES.length - 1;
    } else if (event.key === "Escape") {
      event.preventDefault();
      setIsSelectOpen(false);
      triggerRef.current?.focus();
      return;
    } else {
      return;
    }

    setActiveIndex(nextIndex);
  };

  return (
    <div className={css.filters}>
      <div className={css.selectWrapper} ref={selectRef}>
        <button
          ref={triggerRef}
          className={`${css.categorySelect} ${
            selectedCategory ? css.selectedCategory : ""
          }`}
          type="button"
          onClick={handleSelectOpen}
          aria-haspopup="listbox"
          aria-expanded={isSelectOpen}
          aria-controls="medicine-category-listbox"
        >
          <span>{selectedCategory || "Product category"}</span>

          <svg
            className={`${css.selectIcon} ${isSelectOpen ? css.rotated : ""}`}
            width="16"
            height="16"
            aria-hidden="true"
          >
            <use href="/icons/sprite.svg#icon-chevron-down" />
          </svg>
        </button>

        {isSelectOpen && (
          <div
            className={css.categoryOptions}
            id="medicine-category-listbox"
            role="listbox"
            aria-label="Product categories"
          >
            {PRODUCT_CATEGORIES.map((category, index) => (
              <button
                key={category}
                className={`${css.categoryOption} ${
                  selectedCategory === category ? css.activeOption : ""
                }`}
                type="button"
                role="option"
                aria-selected={selectedCategory === category}
                onClick={() => handleCategorySelect(category)}
                onKeyDown={(event) => handleOptionKeyDown(event, index)}
              >
                {category}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={css.searchWrapper}>
        <input
          className={css.searchInput}
          type="text"
          placeholder="Search medicine"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />

        <svg
          className={css.searchIcon}
          width="16"
          height="16"
          aria-hidden="true"
        >
          <use href="/icons/sprite.svg#icon-search" />
        </svg>
      </div>

      <button
        className={css.filterButton}
        type="button"
        onClick={onFilter}
        disabled={isLoading}
      >
        <svg width="14" height="14" aria-hidden="true">
          <use href="/icons/sprite.svg#icon-filter" />
        </svg>

        <span>Filter</span>
      </button>
    </div>
  );
}

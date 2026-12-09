"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import toast from "react-hot-toast";
import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { getProducts } from "@/services/products/productsApi";
import type { Product } from "@/types/product";
import type { RegisterCredentials } from "@/types/auth";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { updateCartItems } from "@/redux/slices/cartSlice";
import { registerUser } from "@/redux/slices/authSlice";
import { registerValidationSchema } from "@/validation/authValidation";
import Modal from "@/components/Modal/Modal";
import RegisterModal from "@/components/RegisterModal/RegisterModal";
import LoginModal from "@/components/LoginModal/LoginModal";
import MedicineList from "@/components/MedicineList/MedicineList";
import MedicineFilters from "@/components/MedicineFilters/MedicineFilters";
import css from "./MedicinePage.module.css";

const DESKTOP_MEDIA_QUERY = "(min-width: 1440px)";

const subscribeToDesktop = (callback: () => void) => {
  const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);

  mediaQuery.addEventListener("change", callback);

  return () => {
    mediaQuery.removeEventListener("change", callback);
  };
};

const getDesktopSnapshot = () => {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
};

const getServerSnapshot = () => false;

export default function MedicinePage() {
  const dispatch = useAppDispatch();

  const { isAuthenticated, isInitialized } = useAppSelector(
    (state) => state.auth,
  );

  const { items: cartItems, isLoading: isCartLoading } = useAppSelector(
    (state) => state.cart,
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors: registerErrors },
  } = useForm<RegisterCredentials>({
    resolver: yupResolver(registerValidationSchema),
  });

  const [authModalView, setAuthModalView] = useState<"register" | "login">(
    "register",
  );

  const [products, setProducts] = useState<Product[]>([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const [appliedSearch, setAppliedSearch] = useState("");
  const [appliedCategory, setAppliedCategory] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  const isDesktop = useSyncExternalStore(
    subscribeToDesktop,
    getDesktopSnapshot,
    getServerSnapshot,
  );

  const limit = isDesktop ? 12 : 9;

  useEffect(() => {
    let isActive = true;

    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const params = {
          page: currentPage,
          limit,
          ...(appliedSearch && { name: appliedSearch }),
          ...(appliedCategory && { category: appliedCategory }),
        };

        const response = await getProducts(params);

        if (!isActive) return;

        setProducts(response.data.products);
        setTotalPages(response.totalPages);
      } catch (error) {
        if (!isActive) return;

        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
        );

        setProducts([]);
        setTotalPages(0);
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      isActive = false;
    };
  }, [currentPage, limit, appliedSearch, appliedCategory]);

  const handleFilter = () => {
    setCurrentPage(1);
    setAppliedSearch(searchQuery.trim());
    setAppliedCategory(selectedCategory);
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) {
      return;
    }

    setCurrentPage(page);
  };

  const onRegisterSubmit: SubmitHandler<RegisterCredentials> = async (
    values,
  ) => {
    try {
      setIsRegistering(true);

      await dispatch(registerUser(values)).unwrap();

      reset();
      setIsPasswordVisible(false);
      setAuthModalView("login");

      toast.success("Registration successful! Please log in.");
    } catch {
      toast.error("Registration failed. Please try again.");
    } finally {
      setIsRegistering(false);
    }
  };

  const handleCloseAuthModal = () => {
    setIsAuthModalOpen(false);
    setAuthModalView("register");
    reset();
  };

  const handleAddToCart = async (product: Product) => {
    if (!isInitialized || isCartLoading) return;

    if (!isAuthenticated) {
      setAuthModalView("register");
      setIsAuthModalOpen(true);
      return;
    }

    const existingItem = cartItems.find(
      (item) => item.product._id === product._id,
    );

    const updatedItems = existingItem
      ? cartItems.map((item) => ({
          product: item.product._id,
          quantity:
            item.product._id === product._id
              ? item.quantity + 1
              : item.quantity,
        }))
      : [
          ...cartItems.map((item) => ({
            product: item.product._id,
            quantity: item.quantity,
          })),
          {
            product: product._id,
            quantity: 1,
          },
        ];

    try {
      await dispatch(updateCartItems(updatedItems)).unwrap();

      toast.success(`${product.name} added to cart`);
    } catch {
      toast.error("Failed to add product to cart. Please try again.");
    }
  };

  return (
    <main className={css.page}>
      <div className="container">
        <h1 className={css.title}>Medicine</h1>

        <MedicineFilters
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          isLoading={isLoading}
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onFilter={handleFilter}
        />

        <MedicineList
          products={products}
          isLoading={isLoading}
          error={error}
          isInitialized={isInitialized}
          isCartLoading={isCartLoading}
          onAddToCart={handleAddToCart}
        />

        {!isLoading && !error && totalPages > 1 && (
          <div className={css.pagination}>
            <button
              className={css.paginationButton}
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  className={`${css.paginationButton} ${
                    page === currentPage ? css.activePage : ""
                  }`}
                  type="button"
                  onClick={() => handlePageChange(page)}
                  disabled={page === currentPage}
                  aria-current={page === currentPage ? "page" : undefined}
                >
                  {page}
                </button>
              ),
            )}

            <button
              className={css.paginationButton}
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}
      </div>

      <Modal isOpen={isAuthModalOpen} onClose={handleCloseAuthModal}>
        {authModalView === "register" ? (
          <RegisterModal
            register={register}
            errors={registerErrors}
            onSubmit={handleSubmit(onRegisterSubmit)}
            isPasswordVisible={isPasswordVisible}
            onTogglePassword={() => setIsPasswordVisible((prev) => !prev)}
            onSwitchToLogin={() => {
              setAuthModalView("login");
              reset();
              setIsPasswordVisible(false);
            }}
            isLoading={isRegistering}
          />
        ) : (
          <LoginModal />
        )}
      </Modal>
    </main>
  );
}

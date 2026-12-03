import api from "../api";
import type {
  ProductDetailsResponse,
  ProductReviewsQuery,
  ProductReviewsResponse,
  ProductsQuery,
  ProductsResponse,
} from "@/types/product";

export const getProducts = async (params?: ProductsQuery) => {
  const { data } = await api.get<ProductsResponse>("/products", {
    params,
  });

  return data;
};

export const getProductById = async (id: string) => {
  const { data } = await api.get<ProductDetailsResponse>(`/products/${id}`);

  return data;
};

export const getProductReviews = async (
  id: string,
  params?: ProductReviewsQuery,
) => {
  const { data } = await api.get<ProductReviewsResponse>(
    `/products/${id}/reviews`,
    {
      params,
    },
  );

  return data;
};

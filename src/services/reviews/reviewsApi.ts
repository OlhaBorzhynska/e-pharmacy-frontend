import api from "../api";
import type { CustomerReviewsResponse } from "@/types/review";

export const getCustomerReviews = async () => {
  const { data } = await api.get<CustomerReviewsResponse>("/customer-reviews");

  return data;
};

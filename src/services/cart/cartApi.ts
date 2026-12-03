import api from "../api";
import type {
  CartResponse,
  CheckoutCredentials,
  CheckoutResponse,
  UpdateCartItem,
  UpdateCartResponse,
} from "@/types/cart";

export const getCart = async () => {
  const { data } = await api.get<CartResponse>("/cart");

  return data;
};

export const updateCart = async (items: UpdateCartItem[]) => {
  const { data } = await api.put<UpdateCartResponse>("/cart/update", {
    items,
  });

  return data;
};

export const checkoutCart = async (credentials: CheckoutCredentials) => {
  const { data } = await api.post<CheckoutResponse>(
    "/cart/checkout",
    credentials,
  );

  return data;
};

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import type {
  CartItem,
  CheckoutCredentials,
  UpdateCartItem,
} from "@/types/cart";

import * as cartApi from "@/services/cart/cartApi";

interface CartState {
  items: CartItem[];
  isLoading: boolean;
  error: string | null;
}

const initialState: CartState = {
  items: [],
  isLoading: false,
  error: null,
};

export const fetchCart = createAsyncThunk("cart/fetchCart", async () => {
  const response = await cartApi.getCart();

  return response.data.cart;
});

export const updateCartItems = createAsyncThunk(
  "cart/updateCartItems",
  async (items: UpdateCartItem[]) => {
    const response = await cartApi.updateCart(items);

    return response.data.cart;
  },
);

export const checkoutCart = createAsyncThunk(
  "cart/checkout",
  async (credentials: CheckoutCredentials) => {
    const response = await cartApi.checkoutCart(credentials);

    return response.data.order;
  },
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    clearCartError: (state) => {
      state.error = null;
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(fetchCart.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.items;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? "Failed to fetch cart";
      })

      .addCase(updateCartItems.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateCartItems.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.items;
      })
      .addCase(updateCartItems.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? "Failed to update cart";
      })

      .addCase(checkoutCart.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(checkoutCart.fulfilled, (state) => {
        state.isLoading = false;
        state.items = [];
      })
      .addCase(checkoutCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? "Checkout failed";
      });
  },
});

export const { clearCartError, clearCart } = cartSlice.actions;

export default cartSlice.reducer;

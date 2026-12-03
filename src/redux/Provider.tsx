"use client";

import { useEffect } from "react";
import { Provider as ReduxProvider } from "react-redux";

import { makeStore } from "./store";
import { fetchCurrentUser, setAuthInitialized } from "./slices/authSlice";
import { fetchCart } from "./slices/cartSlice";
import { getToken } from "@/utils/tokenStorage";

const store = makeStore();

interface ProviderProps {
  children: React.ReactNode;
}

const Provider = ({ children }: ProviderProps) => {
  useEffect(() => {
    const initializeAuth = async () => {
      const token = getToken();

      if (!token) {
        store.dispatch(setAuthInitialized());
        return;
      }

      try {
        await store.dispatch(fetchCurrentUser()).unwrap();

        await store.dispatch(fetchCart());
      } catch (error) {
        console.error("Failed to restore authentication:", error);
      }
    };

    initializeAuth();
  }, []);

  return <ReduxProvider store={store}>{children}</ReduxProvider>;
};

export default Provider;

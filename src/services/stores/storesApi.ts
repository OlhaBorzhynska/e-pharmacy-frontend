import api from "../api";
import type { StoresQuery, StoresResponse } from "@/types/store";

export const getStores = async (params?: StoresQuery) => {
  const { data } = await api.get<StoresResponse>("/stores", {
    params,
  });

  return data;
};

export const getNearestStores = async (params?: StoresQuery) => {
  const { data } = await api.get<StoresResponse>("/stores/nearest", {
    params,
  });

  return data;
};

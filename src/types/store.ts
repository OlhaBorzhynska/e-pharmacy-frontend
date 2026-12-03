export type StoreStatus = "OPEN" | "CLOSE";

export interface Store {
  _id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  rating: number;
  status: StoreStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface StoresResponse {
  status: "success";
  results: number;
  data: {
    stores: Store[];
  };
}

export interface StoresQuery {
  limit?: number;
}

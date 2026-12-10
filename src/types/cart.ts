export interface CartProduct {
  _id: string;
  name: string;
  photo: string;
  price: number;
  brand?: string;
}

export interface CartItem {
  product: CartProduct;
  quantity: number;
}

export interface Cart {
  _id?: string;
  items: CartItem[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CartResponse {
  status: "success";
  data: {
    cart: Cart;
  };
}

export interface UpdateCartItem {
  product: string;
  quantity: number;
}

export interface UpdateCartResponse {
  status: "success";
  message: string;
  data: {
    cart: Cart;
  };
}

export type PaymentMethod = "Cash On Delivery" | "Bank";

export interface CheckoutCredentials {
  name: string;
  email: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
}

export interface OrderItem {
  product: string;
  name: string;
  photo: string;
  price: number;
  quantity: number;
}

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Completed"
  | "Cancelled";

export interface Order {
  _id: string;
  user: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
  items: OrderItem[];
  totalPrice: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CheckoutResponse {
  status: "success";
  message: string;
  data: {
    order: Order;
  };
}

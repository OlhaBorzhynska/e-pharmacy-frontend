export interface DescriptionSection {
  title: string;
  text: string;
}

export interface DescriptionBlock {
  title: string;
  text?: string;
  sections: DescriptionSection[];
}

export interface Product {
  _id: string;
  name: string;
  photo: string;
  brand?: string;
  description: DescriptionBlock[];
  suppliers: string;
  stock: number;
  price: number;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductReview {
  _id: string;
  product: string;
  name: string;
  photo: string;
  rating: number;
  testimonial: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductsResponse {
  status: "success";
  results: number;
  totalProducts: number;
  totalPages: number;
  currentPage: number;
  data: {
    products: Product[];
  };
}

export interface ProductDetailsResponse {
  status: "success";
  data: {
    product: Product;
    averageRating: number;
    totalReviews: number;
  };
}

export interface ProductReviewsResponse {
  status: "success";
  results: number;
  totalReviews: number;
  totalPages: number;
  currentPage: number;
  data: {
    reviews: ProductReview[];
  };
}

export interface ProductsQuery {
  name?: string;
  category?: string;
  page?: number;
  limit?: number;
}

export interface ProductReviewsQuery {
  page?: number;
  limit?: number;
}

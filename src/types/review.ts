export interface CustomerReview {
  _id: string;
  name: string;
  testimonial: string;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerReviewsResponse {
  status: "success";
  results: number;
  data: {
    reviews: CustomerReview[];
  };
}

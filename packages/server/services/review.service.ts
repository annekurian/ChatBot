import type { Review } from '../generated/prisma/client';
import { reviewRepository } from '../repositories/reviews.repository';

export const reviewService = {
  async getReviews(productId: number): Promise<Review[]> {
    return reviewRepository.getReviewsByProductId(productId);
  },
};

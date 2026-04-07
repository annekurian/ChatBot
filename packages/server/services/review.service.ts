import type { Review } from '../generated/prisma/client';
import { reviewRepository } from '../repositories/reviews.repository';

export const reviewService = {
  async getReviews(productId: number): Promise<Review[]> {
    return reviewRepository.getReviewsByProductId(productId);
  },

  async summarizeReviews(productId: number): Promise<string> {
    //Get the last 10 reviews for summarization
    const reviews = await reviewRepository.getReviewsByProductId(productId, 10);
    const joinedReviews = reviews.map((r) => r.content).join('/n/n');
    // Send it to a LLM to generate a summary
    return 'This is a placeholder for summary';
  },
};

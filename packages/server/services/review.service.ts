import type { Review } from '../generated/prisma/client';
import { reviewRepository } from '../repositories/reviews.repository';
import { OpenAI } from 'openai/client';

export const reviewService = {
  async getReviews(productId: number): Promise<Review[]> {
    return reviewRepository.getReviewsByProductId(productId);
  },

  async summarizeReviews(productId: number): Promise<string> {
    //Get the last 10 reviews for summarization
    const reviews = await reviewRepository.getReviewsByProductId(productId, 10);
    const joinedReviews = reviews.map((r) => r.content).join('/n/n');
    // Send it to a LLM to generate a summary
    const prompt = `
    Summarize the following customer reviews into a short paragraph highlighting key themes, both positive and negative:
    ${joinedReviews}
    `;
    const response = await client.responses.create({
      model: 'gpt-4.1',
      input: prompt,
      temperature: 0.2,
      max_output_tokens: 500,
    });
    return response.output_text;
  },
};

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

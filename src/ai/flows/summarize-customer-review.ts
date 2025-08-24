'use server';
/**
 * @fileOverview An AI agent that summarizes customer reviews.
 *
 * - summarizeCustomerReview - A function that handles the review summarization process.
 * - SummarizeCustomerReviewInput - The input type for the summarizeCustomerReview function.
 * - SummarizeCustomerReviewOutput - The return type for the summarizeCustomerReview function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCustomerReviewInputSchema = z.object({
  reviewText: z.string().describe('The text content of the customer review.'),
});
export type SummarizeCustomerReviewInput = z.infer<typeof SummarizeCustomerReviewInputSchema>;

const SummarizeCustomerReviewOutputSchema = z.object({
  summary: z.string().describe('A short, concise summary of the customer review.'),
});
export type SummarizeCustomerReviewOutput = z.infer<typeof SummarizeCustomerReviewOutputSchema>;

export async function summarizeCustomerReview(input: SummarizeCustomerReviewInput): Promise<SummarizeCustomerReviewOutput> {
  return summarizeCustomerReviewFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCustomerReviewPrompt',
  input: {schema: SummarizeCustomerReviewInputSchema},
  output: {schema: SummarizeCustomerReviewOutputSchema},
  prompt: `Summarize the following customer review in a single sentence:

  {{{reviewText}}}
  `,
});

const summarizeCustomerReviewFlow = ai.defineFlow(
  {
    name: 'summarizeCustomerReviewFlow',
    inputSchema: SummarizeCustomerReviewInputSchema,
    outputSchema: SummarizeCustomerReviewOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';

import { summarizeCustomerReview } from "@/ai/flows/summarize-customer-review";

export async function summarizeReviewAction(reviewText: string) {
    if (!reviewText) {
        return { error: 'Review text cannot be empty.' };
    }

    try {
        const result = await summarizeCustomerReview({ reviewText });
        return { summary: result.summary };
    } catch (error) {
        console.error('AI summarization failed:', error);
        return { error: 'Failed to generate summary. Please try again.' };
    }
}

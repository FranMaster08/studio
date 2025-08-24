import { PageHeader } from "@/components/shared/page-header";
import { ReviewSummarizer } from "@/components/insights/review-summarizer";

export default function InsightsPage() {
    return (
        <>
            <PageHeader
                title="AI Customer Review Insights"
                description="Paste a customer review below to get an AI-generated summary."
            />
            <ReviewSummarizer />
        </>
    );
}

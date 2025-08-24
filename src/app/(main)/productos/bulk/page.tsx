import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Upload } from "lucide-react";

export default function ProductsBulkPage() {
    return (
        <>
            <PageHeader title="Bulk Product Upload" description="This feature is under construction." />
            <Card className="flex flex-col items-center justify-center h-96 border-dashed">
                <CardContent className="flex flex-col items-center justify-center text-center text-muted-foreground">
                    <Upload className="h-16 w-16 mb-4" />
                    <h3 className="text-xl font-semibold">Bulk Upload Coming Soon</h3>
                    <p>The interface for bulk product creation will be available here.</p>
                </CardContent>
            </Card>
        </>
    );
}

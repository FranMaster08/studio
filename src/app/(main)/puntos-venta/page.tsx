import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Store } from "lucide-react";

export default function SalesPointsPage() {
    return (
        <>
            <PageHeader title="Sales Points" description="This feature is under construction." />
            <Card className="flex flex-col items-center justify-center h-96 border-dashed">
                <CardContent className="flex flex-col items-center justify-center text-center text-muted-foreground">
                    <Store className="h-16 w-16 mb-4" />
                    <h3 className="text-xl font-semibold">Sales Point Management Coming Soon</h3>
                    <p>The interface to manage sales points will be available here.</p>
                </CardContent>
            </Card>
        </>
    );
}

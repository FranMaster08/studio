import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Package } from "lucide-react";

export default function ProductsPage() {
    return (
        <>
            <PageHeader title="Products" description="This feature is under construction." />
            <Card className="flex flex-col items-center justify-center h-96 border-dashed">
                <CardContent className="flex flex-col items-center justify-center text-center text-muted-foreground">
                    <Package className="h-16 w-16 mb-4" />
                    <h3 className="text-xl font-semibold">Product Management Coming Soon</h3>
                    <p>The interface to manage products will be available here.</p>
                </CardContent>
            </Card>
        </>
    );
}

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Link2 } from "lucide-react";

export default function OperatorPdvPage() {
    return (
        <>
            <PageHeader title="Operator-PDV Links" description="This feature is under construction." />
            <Card className="flex flex-col items-center justify-center h-96 border-dashed">
                <CardContent className="flex flex-col items-center justify-center text-center text-muted-foreground">
                    <Link2 className="h-16 w-16 mb-4" />
                    <h3 className="text-xl font-semibold">Operator Link Management Coming Soon</h3>
                    <p>The interface to manage operator links to sales points will be available here.</p>
                </CardContent>
            </Card>
        </>
    );
}

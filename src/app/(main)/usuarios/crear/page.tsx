import { UserForm } from "@/components/users/user-form";
import { PageHeader } from "@/components/shared/page-header";

export default function CreateUserPage() {
    return (
        <>
            <PageHeader
                title="Create New User"
                description="Fill out the form to add a new user to the system."
            />
            <UserForm />
        </>
    );
}

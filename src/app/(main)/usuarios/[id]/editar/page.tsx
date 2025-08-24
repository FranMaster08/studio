import { UserForm } from "@/components/users/user-form";
import { PageHeader } from "@/components/shared/page-header";
import { api } from "@/lib/api";
import { UserResponseDto } from "@/lib/definitions";
import { notFound } from "next/navigation";

async function getUser(id: string) {
    try {
        const user = await api.get<UserResponseDto>(`/user/${id}`);
        return user;
    } catch (error: any) {
        if (error.status === 404) {
            notFound();
        }
        console.error("Failed to fetch user", error);
        return null;
    }
}


export default async function EditUserPage({ params }: { params: { id: string } }) {
    const user = await getUser(params.id);

    if (!user) {
        return (
            <PageHeader
                title="Edit User"
                description="Could not load user data."
            />
        )
    }

    return (
        <>
            <PageHeader
                title="Edit User"
                description={`Editing details for ${user.name}.`}
            />
            <UserForm user={user} />
        </>
    );
}

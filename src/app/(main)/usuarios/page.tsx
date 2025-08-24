import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import Link from 'next/link';
import { api } from '@/lib/api';
import { buildQueryString } from '@/lib/utils';
import type { UserResponseDto } from '@/lib/definitions';
import { UserTable } from '@/components/users/user-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type UsersPageProps = {
  searchParams: {
    [key: string]: string | string[] | undefined;
  };
};

async function getUsers(searchParams: UsersPageProps['searchParams']) {
  const page = typeof searchParams.page === 'string' ? Number(searchParams.page) : 1;
  const limit = typeof searchParams.limit === 'string' ? Number(searchParams.limit) : 10;
  const name = typeof searchParams.name === 'string' ? searchParams.name : undefined;
  const email = typeof searchParams.email === 'string' ? searchParams.email : undefined;

  // This is just a placeholder for how you would handle sorting from the UI
  const sortBy = 'createdAt';
  const order = 'DESC';

  const query = buildQueryString({ page, limit, name, email, sortBy, order });
  
  try {
    const users = await api.get<UserResponseDto[]>(`/user?${query}`);
    // The API doesn't return total count, so we'll simulate it for pagination
    const totalCount = users.length > 0 ? 100 : 0; 
    return { users, pageCount: Math.ceil(totalCount / limit) };
  } catch (error) {
    console.error("Failed to fetch users", error);
    return { users: [], pageCount: 0 };
  }
}

export default async function UsersPage({ searchParams }: UsersPageProps) {
  const { users, pageCount } = await getUsers(searchParams);

  return (
    <>
      <PageHeader
        title="Users"
        description="Manage all users in the system."
      >
        <Button asChild>
          <Link href="/usuarios/crear">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add User
          </Link>
        </Button>
      </PageHeader>
      <Card>
        <CardContent className="pt-6">
          <UserTable data={users} pageCount={pageCount} />
        </CardContent>
      </Card>
    </>
  );
}

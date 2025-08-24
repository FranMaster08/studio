import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Package, Users, ShoppingCart } from 'lucide-react';
import { RecentSales } from '@/components/dashboard/recent-sales';
import { api } from '@/lib/api';
import type { PedidoResponseDto, ProductoResponseDto, UserResponseDto } from '@/lib/definitions';
import { buildQueryString } from '@/lib/utils';

async function getDashboardData() {
  try {
    const [users, products, orders] = await Promise.all([
      api.get<UserResponseDto[]>(`/user?${buildQueryString({ limit: 5, sortBy: 'createdAt', order: 'DESC' })}`),
      api.get<ProductoResponseDto[]>(`/productos?${buildQueryString({ limit: 5, sortBy: 'createdAt', order: 'DESC' })}`),
      api.get<PedidoResponseDto[]>(`/pedidos?${buildQueryString({ limit: 5, sortBy: 'createdAt', order: 'DESC' })}`),
    ]);

    // In a real scenario, we'd have count endpoints. We'll simulate this.
    const totalUsers = users.length > 0 ? 125 : 0;
    const totalProducts = products.length > 0 ? 842 : 0;
    const totalOrders = orders.length > 0 ? 450 : 0;
    const totalRevenue = orders.reduce((acc, order) => {
        return acc + (order.lineas.reduce((lineAcc, line) => lineAcc + (line.subtotalSnapshot || 0), 0));
    }, 0);


    return {
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue,
      recentOrders: orders,
    };
  } catch (error) {
    console.error("Failed to fetch dashboard data:", error);
    return {
      totalUsers: 0,
      totalProducts: 0,
      totalOrders: 0,
      totalRevenue: 0,
      recentOrders: [],
    };
  }
}

export default async function DashboardPage() {
  const data = await getDashboardData();

  return (
    <>
      <PageHeader title="Dashboard" description="An overview of your business performance." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${data.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{data.totalUsers}</div>
            <p className="text-xs text-muted-foreground">+12 since last hour</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalProducts}</div>
            <p className="text-xs text-muted-foreground">+5 added this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{data.totalOrders}</div>
            <p className="text-xs text-muted-foreground">+19% from last month</p>
          </CardContent>
        </Card>
      </div>
      <div className="mt-6">
        <Card>
            <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
                <RecentSales orders={data.recentOrders} />
            </CardContent>
        </Card>
      </div>
    </>
  );
}

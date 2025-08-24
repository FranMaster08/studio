import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import type { PedidoResponseDto } from "@/lib/definitions"

export function RecentSales({ orders }: { orders: PedidoResponseDto[] }) {
  if (orders.length === 0) {
    return (
      <div className="flex items-center justify-center h-40 text-muted-foreground">
        No recent orders.
      </div>
    );
  }
  
  return (
    <div className="space-y-8">
      {orders.map((order) => {
        const total = order.lineas.reduce((acc, line) => acc + (line.subtotalSnapshot || 0), 0);
        return (
          <div className="flex items-center" key={order.id}>
            <Avatar className="h-9 w-9">
              <AvatarImage src={`https://placehold.co/100x100.png`} alt="Avatar" data-ai-hint="avatar person" />
              <AvatarFallback>{order.userId.substring(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="ml-4 space-y-1">
              <p className="text-sm font-medium leading-none">User ID: {order.userId}</p>
              <p className="text-sm text-muted-foreground">
                Order: {order.codigo}
              </p>
            </div>
            <div className="ml-auto font-medium">+${total.toFixed(2)}</div>
          </div>
        );
      })}
    </div>
  )
}

import { Bot } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2 p-2">
      <Bot className="h-8 w-8 text-primary" />
      <h1 className="text-xl font-bold text-primary-foreground group-data-[collapsible=icon]:hidden">
        AnguSales
      </h1>
    </div>
  );
}

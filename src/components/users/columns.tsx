'use client';

import { ColumnDef } from '@tanstack/react-table';
import { UserResponseDto } from '@/lib/definitions';
import { Checkbox } from '@/components/ui/checkbox';
import { DataTableColumnHeader } from '../shared/data-table-column-header';
import { DataTableRowActions } from './data-table-row-actions';
import { Badge } from '../ui/badge';
import { format } from 'date-fns';

export const columns: ColumnDef<UserResponseDto>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && 'indeterminate')
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'name',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Name" />
    ),
  },
  {
    accessorKey: 'email',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Email" />
    ),
  },
  {
    accessorKey: 'rol',
    header: 'Role',
    cell: ({ row }) => {
      const role = row.original.rol;
      const variant = role === 'admin' ? 'default' : 'secondary';
      return <Badge variant={variant}>{role}</Badge>;
    },
  },
  {
    accessorKey: 'isActive',
    header: 'Status',
    cell: ({ row }) => {
        const isActive = row.original.isActive;
        return <Badge variant={isActive ? 'outline' : 'destructive'}>{isActive ? 'Active' : 'Inactive'}</Badge>;
    }
  },
  {
    accessorKey: 'createdAt',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Created At" />
    ),
    cell: ({ row }) => {
        return <span>{format(new Date(row.original.createdAt), 'MMM d, yyyy')}</span>;
    },
  },
  {
    id: 'actions',
    cell: ({ row }) => <DataTableRowActions row={row} />,
  },
];

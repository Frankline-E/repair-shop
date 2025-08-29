'use client'

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useRouter } from 'next/navigation';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import type { SelectCustomerSchemaType } from '@/zod-schemas/customer.schema';


type Props = {
  data: SelectCustomerSchemaType[],
};

export const CustomerTable = ({data}: Props) => {
  const router = useRouter();

  const columnHeadersArray: Array<keyof SelectCustomerSchemaType> = ['firstName', 'lastName', 'email', 'phone', 'city', 'zip'];
  const columnHelper = createColumnHelper<SelectCustomerSchemaType>();
  //const columns = [columnHelper.accessor('firstName', {header: 'First Name'})]
  const columns = columnHeadersArray.map((columnName) => {
    return columnHelper.accessor(columnName, {
      id: columnName,
      header: columnName[0].toUpperCase() + columnName.slice(1),
    });
  });

  const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <div className='mt-6 rounded-lg overflow-hidden border border-border'>
      <Table className='border'>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {

                return (
                  <TableHead key={header.id} className='bg-secondary justify-start'>
                    <div className='justify-start'>
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </div>
                  </TableHead>
                );
              })}
            </TableRow>
           ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id} onClick={() => router.push(`/customers/form?customerId=${row.original.id}`)} className='cursor-pointer hover:bg-border/25 dark:hover:bg-ring/40'>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id} className='border' >
                  { flexRender(cell.column.columnDef.cell, cell.getContext()) }
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};


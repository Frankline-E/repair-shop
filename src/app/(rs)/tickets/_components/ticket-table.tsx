'use client'

import { 
  useState 
} from 'react';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnFiltersState,
  SortingState,
  getPaginationRowModel,
  getFilteredRowModel,
  getFacetedUniqueValues,
  getSortedRowModel,
} from '@tanstack/react-table';
import { useRouter } from 'next/navigation';
import { CircleCheckIcon, CircleXIcon, ArrowUpDown, AArrowDown, AArrowUp, ArrowUp, ArrowDown } from 'lucide-react';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Filter } from '@/components/react-table/filter';

//import type { SelectCustomerSchemaType } from '@/zod-schemas/customer.schema';
import type { TicketSearchResultsType } from '@/lib/queries/ticket.queries/get-ticket-search-results';


type Props = {
  data: TicketSearchResultsType,
};

type RowType = TicketSearchResultsType[0];

export const TicketTable = ({data}: Props) => {
  const router = useRouter();
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [sorting, setSorting] = useState<SortingState>([{id: 'ticketDate', desc: false}])

  const columnHeadersArray: Array<keyof RowType> = ['ticketDate', 'title', 'tech', 'firstName', 'lastName', 'email', 'completed'];
  const columnHelper = createColumnHelper<RowType>();

  //const columns = [columnHelper.accessor('firstName', {header: 'First Name'})]
  const columns = columnHeadersArray.map((columnName) => {
    return columnHelper.accessor((row) => { // Transformational: Change the boolean to string
      const value = row[columnName];
      if(columnName === 'ticketDate' && value instanceof Date) return value.toLocaleDateString('en-US', {year: 'numeric', month: '2-digit', day: '2-digit'});
      if(columnName === 'completed') return value ? 'COMPLETED' : 'OPEN';
      return value;
    }, {
      id: columnName,
      // header: columnName[0].toUpperCase() + columnName.slice(1),
      header: ({column}) => {
        return (
          <Button variant='ghost' onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')} className='pl-1 w-full flex justify-between'>
            {columnName[0].toUpperCase() + columnName.slice(1)}
            {column.getIsSorted() === 'asc' && <ArrowUp className='ml-2 h-4 w-4' />}
            {column.getIsSorted() === 'desc' && <ArrowDown className='ml-2 h-4 w-4' />}
            {column.getIsSorted() !== 'asc' && column.getIsSorted() !== 'desc' && <ArrowUpDown className='ml-2 h-4 w-4' />}
          </Button>
        );
      },
      cell: ({getValue}) => { // Presentational
        const value = getValue();
        if(columnName === 'completed') {
          return (
            <div className='grid place-content-center'>
              { value === 'OPEN' ? <CircleXIcon className='opacity-25' /> : <CircleCheckIcon className='text-green-600' /> }
            </div>
          );
        };
        return value;
      },
    });
  });

  const table = useReactTable({ 
    data, 
    columns,
    state: {
      sorting,
      columnFilters,
    },
    initialState: {
      pagination: { pageSize: 10 },
    },
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getCoreRowModel(),
    getFilteredRowModel: getCoreRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className='mt-6'>
      <div className='rounded-lg overflow-hidden border border-border'>
        <Table className='border'>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {

                  return (
                    <TableHead key={header.id} className='bg-secondary p-1 border'>
                      <div className='sm:text-lg'>
                        {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                      </div>
                      {header.column.getCanFilter() ? (
                        <div className='grid place-content-center'>
                          <Filter column={header.column} />
                        </div>
                      ) : null}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} onClick={() => router.push(`/tickets/form?ticketId=${row.original.id}`)} className='cursor-pointer hover:bg-border/25 dark:hover:bg-ring/40'>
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

      <div className='flex justify-between items-center p-2 py-3'>
        <div className='flex basis-1/3 items-center'>
          <p className='whitespace-nowrap font-bold'>
            {`Page ${table.getState().pagination.pageIndex + 1} of ${table.getPageCount()}`} 
            &nbsp; &nbsp;
            {`[${table.getFilteredRowModel().rows.length} ${table.getFilteredRowModel().rows.length !== 1 ? 'total results' : 'result'}]`}
          </p>
        </div>
        <div className='space-x-1'>
          <Button variant='outline' onClick={() => table.resetSorting()}>Reset Sorting</Button>
          <Button variant='outline' onClick={() => table.resetColumnFilters()}>Reset Filters</Button>
          <Button variant='outline' onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>Previous</Button>
          <Button variant='outline' onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>Next</Button>
        </div>
      </div>
    </div>
  );
};


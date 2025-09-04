'use client'

import { 
  useState,
  useMemo,
} from 'react';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnFiltersState,
  SortingState,
  //getPaginationRowModel,
  //getFilteredRowModel,
  getFacetedUniqueValues,
  getSortedRowModel,
} from '@tanstack/react-table';
import { useRouter, useSearchParams } from 'next/navigation';
import { CircleCheckIcon, CircleXIcon, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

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

import { usePolling } from '@/hooks/use-polling';

//import type { SelectCustomerSchemaType } from '@/zod-schemas/customer.schema';
import type { TicketSearchResultsType } from '@/lib/queries/ticket.queries/get-ticket-search-results';


type Props = {
  data: TicketSearchResultsType,
};

type RowType = TicketSearchResultsType[0];

export const TicketTable = ({data}: Props) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [sorting, setSorting] = useState<SortingState>([{id: 'ticketDate', desc: false}]);

  const columnHeadersArray: Array<keyof RowType> = ['ticketDate', 'title', 'tech', 'firstName', 'lastName', 'email', 'completed'];
  const columnHelper = createColumnHelper<RowType>();

  usePolling(300000, searchParams.get('searchTerm'));
  const pageIndex = useMemo(() => {
    const page = searchParams.get('page');
    return page ? parseInt(page) - 1 : 0;
  }, [ searchParams ]);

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
      pagination: { pageIndex, pageSize: 10 },
    },
    onColumnFiltersChange: setColumnFilters,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getCoreRowModel(),
    getFilteredRowModel: getCoreRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getSortedRowModel: getSortedRowModel(),
  });

  const handleNext = () => {
    const newIndex = table.getState().pagination.pageIndex + 1;
    table.setPageIndex(newIndex);
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', (newIndex + 1).toString())
    router.replace(`?${params.toString()}`, { scroll: false });
  };
  const handlePrevious = () => {
    const newIndex = table.getState().pagination.pageIndex - 1;
    table.setPageIndex(newIndex);
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', (newIndex + 1).toString())
    router.replace(`?${params.toString()}`, { scroll: false });
  };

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
                          <Filter column={header.column} filteredRows={table.getFilteredRowModel().rows.map(row => row.getValue(header.column.id))} />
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

      <div className='flex justify-between items-center p-2 py-3 gap-1 flex-wrap'>
        <div className=''>
          <p className='whitespace-nowrap font-bold'>
            {`Page ${table.getState().pagination.pageIndex + 1} of ${table.getPageCount()}`} 
            &nbsp; &nbsp;
            {`[${table.getFilteredRowModel().rows.length} ${table.getFilteredRowModel().rows.length !== 1 ? 'total results' : 'result'}]`}
          </p>
        </div>
        <div className='flex flex-row gap-1'>
          <div className='flex flex-row gap-1 flex-wrap'>
            <Button variant='outline' onClick={ () => router.refresh() }>Refresh Data</Button>
            <Button variant='outline' onClick={ () => table.resetSorting() }>Reset Sorting</Button>
            <Button variant='outline' onClick={ () => table.resetColumnFilters() }>Reset Filters</Button>
          </div>
          <div className='flex flex-row gap-1'>
            <Button variant='outline' onClick={ () => handlePrevious() } disabled={!table.getCanPreviousPage()}>Previous</Button>
            <Button variant='outline' onClick={ () => handleNext() } disabled={!table.getCanNextPage()}>Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
};


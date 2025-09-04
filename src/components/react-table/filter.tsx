import { 
  // useReducer,
  // useState,
} from 'react';
import {
  Column,
  // ColumnDef,
  // ColumnFiltersState,
  // RowData,
  //flexRender,
  // getCoreRowModel,
  // getFilteredRowModel,
  // getPaginationRowModel,
  // getSortedRowModel,
  // useReactTable,
} from '@tanstack/react-table'

import { DebouncedInput } from '@/components/react-table/debounced-input';


type Props<T> = {
  column: Column<T, unknown>,
  filteredRows: string[] | string,
};

// interface ColumnMeta<TData extends RowData, TValue> {
//   filterVariant?: 'text' | 'range' | 'select'
// }

export const Filter = <T,>({column, filteredRows}: Props<T>) => {
  const columnFilterValue = column.getFilterValue();
  const uniqueFilteredValues = new Set(filteredRows);

  const sortedUniqueValues = Array.from(uniqueFilteredValues).sort();
  //const sortedUniqueValues = Array.from(column.getFacetedUniqueValues().keys()).sort()
  
  return (
    <>
      <datalist id={column.id + 'list'}>
        {sortedUniqueValues.map((value, i) => {
          return (
            <option value={value} key={`${i}-${column.id}`} />
          );
        })}
      </datalist>
      <DebouncedInput 
        type='text' 
        list={column.id + 'list'}
        value={(columnFilterValue ?? '') as string} 
        onChange={(value) => column.setFilterValue(value)}
        placeholder={`Search... (${uniqueFilteredValues.size})`}
        //placeholder={`Search... (${[...column.getFacetedUniqueValues()].filter(arr => arr[0]).length})`}
        className='w-full border shadow rounded bg-card'
      />
    </>
  );
};

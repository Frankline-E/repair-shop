import React from 'react';
import * as Sentry from '@sentry/nextjs';

import { getCustomerSearchResults } from '@/lib/queries/customer.queries/get-customer-search-results';
import { CustomerSearch } from '@/app/(rs)/customers/_components/customer-search';
import { CustomerTable } from '@/app/(rs)/customers/_components/customer-table';


export const metadata = {
  title: 'Customer Search'
};

type CustomersPageProps = {
  searchParams: Promise<{ [key: string]: string | undefined }>
};

const CustomersPage = async({searchParams}: CustomersPageProps) => {
  const { searchTerm } = await searchParams;

  if(!searchTerm) return <CustomerSearch />;
  const span = Sentry.startInactiveSpan({name: 'getCustomerSearchResults-2'})
  const results = await getCustomerSearchResults(searchTerm);
  span.end();
  // Return results
  return (
    <div className='animate-appear'>
      <CustomerSearch />
      {results.length ? <CustomerTable data={results} /> : ( <p className='mt-4'>No Results found</p>)}
    </div>
  );
};

export default CustomersPage;

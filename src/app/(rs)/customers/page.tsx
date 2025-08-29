import React from 'react';
import { CustomerSearch } from './_components/customer-search';
import { getCustomerSearchResults } from '@/lib/queries/customer.queries/get-customer-search-results';


export const metadata = {
  title: 'Customer Search'
};

type CustomersPageProps = {
  searchParams: Promise<{ [key: string]: string | undefined }>
};

const CustomersPage = async({searchParams}: CustomersPageProps) => {
  const { searchTerm } = await searchParams;

  if(!searchTerm) return <CustomerSearch />;
  // Query database
  const results = await getCustomerSearchResults(searchTerm)
  // Return results
  return (
    <div className='animate-appear'>
      <CustomerSearch />
      <p>{ JSON.stringify(results) }</p>
    </div>
  );
};

export default CustomersPage;

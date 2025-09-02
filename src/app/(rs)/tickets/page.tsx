import React from 'react';
import { getOpenTickets, getTicketSearchResults } from '@/lib/queries/ticket.queries/get-ticket-search-results';
import { TicketSearch } from '@/app/(rs)/tickets/_components/ticket-search';
import { TicketTable } from '@/app/(rs)/tickets/_components/ticket-table';

export const metadata = {
  title: 'Customer Search'
};

type TicketPageProps = {
  searchParams: Promise<{ [key: string]: string | undefined }>
};

const TicketPage = async({searchParams}: TicketPageProps) => {
  // Await the searchParams promise
  const resolvedSearchParams = await searchParams;
  const searchTerm = resolvedSearchParams.searchTerm;

  if(!searchTerm) {
    // query default results (Get Open Tickets)
    const results = await getOpenTickets();
    return (
      <>
        <TicketSearch />
        { results.length ? <TicketTable data={results} /> : <p className='mt-4'>No open tickets found</p> }
      </>
    );
  }
  
  // Query search results
  const results = await getTicketSearchResults(searchTerm);
  
  // Return search results
  return (
    <div className='animate-appear'>
      <TicketSearch />
      { results.length ? <TicketTable data={results} /> : <p className='mt-4'>No results found</p> }
    </div>
  );
};

export default TicketPage;

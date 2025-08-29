import React from 'react';
import { TicketSearch } from './_components/ticket-search';
import { getOpenTickets, getTicketSearchResults } from '@/lib/queries/ticket.queries/get-ticket-search-results';


export const metadata = {
  title: 'Customer Search'
};

type TicketPageProps = {
  searchParams: Promise<{ [key: string]: string | undefined }>
};

const TicketPage = async({searchParams}: TicketPageProps) => {
  const { searchTerm } = await searchParams;

  //if(!searchTerm) return <TicketSearch />;
  if(!searchTerm) {
    // query default results (Get Open Tickets)
    const results = await getOpenTickets();
    return (
      <>
        <TicketSearch />
        <p>{ JSON.stringify(results) }</p>
      </>
    );
  }
  // Query search results
  const results = await getTicketSearchResults(searchTerm)
  // Return search results
  return (
    <div className='animate-appear'>
      <TicketSearch />
      <p>{ JSON.stringify(results) }</p>
    </div>
  );
};

export default TicketPage;

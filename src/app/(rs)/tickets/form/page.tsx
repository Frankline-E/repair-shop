import * as Sentry from '@sentry/nextjs';

import { InfoDialog } from '@/components/info-dialog';
import { getTicket } from '@/lib/queries/ticket.queries/get-ticket';
import { getCustomer } from '@/lib/queries/customer.queries/get-customer';
import { TicketForm } from '../_components/ticket-form';


type TicketFormPageProps = {
  searchParams: Promise<{[key: string]: string | undefined}>
};

const TicketFormPage = async({ searchParams }: TicketFormPageProps) => {
  try {
    const { customerId, ticketId } = await searchParams;
    //if(!customerId && !ticketId) return {error: 'Customer ID and Ticket ID are required to load ticket form'};
    if(!customerId && !ticketId) return <InfoDialog message={`Customer ID and Ticket ID are required to load ticket form.`} />

    // New Ticket form: 
    if(customerId) {
      const customer = await getCustomer(customerId);
      if(!customer) return <InfoDialog message={`Customer ID # "${customerId}" not found.`} />
      if(!customer.active) return <InfoDialog message={`Customer ID # "${customerId}" not active.`} />

      // Return ticket form.
      console.log(customer)
      return <TicketForm customer={customer} />
    };
    // Edit Ticket Form
    if(ticketId) {
      const ticket = await getTicket(ticketId);
      if(!ticket) return <InfoDialog message={`Ticket ID: "${ticketId}" not found.`} />

      const customer = await getCustomer(ticket.customerId);

      // Return Ticket Form
      console.log('TICKET: ', ticket);
      console.log('CUSTOMER: ', customer);
      return <TicketForm customer={customer} ticket={ticket} />
    }
  } catch (error) {
    Sentry.captureException(error);
    if(error instanceof Error) throw error;
  }
};

export default TicketFormPage;

import * as Sentry from '@sentry/nextjs';
import { Users, init as kindeInnit } from '@kinde/management-api-js';
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';

import { InfoDialog } from '@/components/info-dialog';
import { getTicket } from '@/lib/queries/ticket.queries/get-ticket';
import { getCustomer } from '@/lib/queries/customer.queries/get-customer';
import { TicketForm } from '../_components/ticket-form';


type TicketFormPageProps = {
  searchParams: Promise<{[key: string]: string | undefined}>
};

export const generateMetadata = async({ searchParams }: TicketFormPageProps) => {
  const { customerId, ticketId } = await searchParams;

  if(!customerId && !ticketId) return { title: 'Missing Ticket ID or Customer ID' };
  if(customerId) return { title: `New Ticket for Customer "${customerId}"` };
  if(ticketId) return { title: `Edit Ticket "${ticketId}"` };
};

const TicketFormPage = async({ searchParams }: TicketFormPageProps) => {
  try {
    const { customerId, ticketId } = await searchParams;
    //if(!customerId && !ticketId) return {error: 'Customer ID and Ticket ID are required to load ticket form'};
    if(!customerId && !ticketId) return <InfoDialog message={`Customer ID and Ticket ID are required to load ticket form.`} />

    const { getPermission, getUser } = getKindeServerSession();
    const [managePermission, user] = await Promise.all([getPermission('manager'), getUser()]);
    const isManager = managePermission?.isGranted;

    // New Ticket form: 
    if(customerId) {
      const customer = await getCustomer(customerId);
      if(!customer) return <InfoDialog message={`Customer ID # "${customerId}" not found.`} />
      if(!customer.active) return <InfoDialog message={`Customer ID # "${customerId}" not active.`} />

      // Return ticket form.
      if(isManager) {
        kindeInnit(); // Initializes the Kinde Management API
        const { users } = await Users.getUsers();
        const techs = users ? users.map((user) => ({ id: user.email!, description: user.email! })) : [];

        return <TicketForm customer={customer} techs={techs} />
      } else {
        return <TicketForm customer={customer} />
      }
    };
    // Edit Ticket Form
    if(ticketId) {
      const ticket = await getTicket(ticketId);
      if(!ticket) return <InfoDialog message={`Ticket ID: "${ticketId}" not found.`} />

      const customer = await getCustomer(ticket.customerId);

      // Return Ticket Form
      if(isManager) {
        kindeInnit(); // Initializes the Kinde Management API
        const { users } = await Users.getUsers();
        const techs = users ? users.map((user) => ({ id: user.email!, description: user.email! })) : [];

        return <TicketForm customer={customer} ticket={ticket} techs={techs} />
      } else {
        const isEditable = user?.email?.toLowerCase() === ticket.tech.toLowerCase();
        return <TicketForm customer={customer} ticket={ticket} isEditable={isEditable} />
      }
    }
  } catch (error) {
    Sentry.captureException(error);
    if(error instanceof Error) throw error;
  }
};

export default TicketFormPage;

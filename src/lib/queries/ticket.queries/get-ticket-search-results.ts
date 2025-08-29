import { ilike, or, eq } from 'drizzle-orm';

import { db } from '@/database';
import { customers, tickets } from '@/database/schema';


export const getOpenTickets = async() => {
  const results = await db.select({
    ticketDate: tickets.createdAt,
    title: tickets.title,
    firstName: customers.firstName,
    lastName: customers.lastName,
    email: customers.email,
    tech: tickets.tech,
  })
    .from(tickets)
    .leftJoin(customers, eq(tickets.customerId, customers.id))
    .where(eq(tickets.completed, false));
  
  return results;
};

export const getTicketSearchResults = async(searchTerm: string) => {
  const results = await db.select({
    ticketDate: tickets.createdAt,
    title: tickets.title,
    firstName: customers.firstName,
    lastName: customers.lastName,
    email: customers.email,
    tech: tickets.tech,
  })
    .from(tickets)
    .leftJoin(customers, eq(tickets.customerId, customers.id))
    .where(
      or (
        ilike(tickets.title,        `%${searchTerm}%`),
        ilike(tickets.description,  `%${searchTerm}%`),
        ilike(tickets.tech,         `%${searchTerm}%`),

        ilike(customers.firstName,  `%${searchTerm}%`),
        ilike(customers.lastName,   `%${searchTerm}%`),
        ilike(customers.email,      `%${searchTerm}%`),
        ilike(customers.phone,      `%${searchTerm}%`),
        ilike(customers.address1,   `%${searchTerm}%`),
        ilike(customers.address2,   `%${searchTerm}%`),
        ilike(customers.city,       `%${searchTerm}%`),
        ilike(customers.state,      `%${searchTerm}%`),
        ilike(customers.zip,        `%${searchTerm}%`),
        //ilike(customers.notes,      `%${searchTerm}%`),
      )
    );

  return results;
};

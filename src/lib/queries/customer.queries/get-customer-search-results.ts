import { ilike, or } from 'drizzle-orm';

import { db } from '@/database';
import { customers } from '@/database/schema';


export const getCustomerSearchResults = async(searchTerm: string) => {
  const results = await db.select()
    .from(customers)
    .where(
      or (
        ilike(customers.firstName,  `%${searchTerm}%`),
        ilike(customers.lastName,   `%${searchTerm}%`),
        ilike(customers.email,      `%${searchTerm}%`),
        ilike(customers.phone,      `%${searchTerm}%`),
        ilike(customers.address1,   `%${searchTerm}%`),
        ilike(customers.address2,   `%${searchTerm}%`),
        ilike(customers.city,       `%${searchTerm}%`),
        ilike(customers.state,      `%${searchTerm}%`),
        ilike(customers.zip,        `%${searchTerm}%`),
        ilike(customers.notes,      `%${searchTerm}%`),
      )
    );

  return results;
};

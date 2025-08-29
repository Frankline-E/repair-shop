import { ilike, or, sql } from 'drizzle-orm';

import { db } from '@/database';
import { customers } from '@/database/schema';


// 

export const getCustomerSearchResults = async(searchTerm: string) => {
  const results = await db.select()
    .from(customers)
    .where(
      or (
        ilike(customers.firstName,  `%${searchTerm}%`),
        ilike(customers.lastName,   `%${searchTerm}%`),
        ilike(customers.email,      `%${searchTerm}%`),
        ilike(customers.phone,      `%${searchTerm}%`),
        ilike(customers.city,       `%${searchTerm}%`),
        ilike(customers.zip,        `%${searchTerm}%`),
        sql`lower(concat(${customers.firstName}, ' ', ${customers.lastName})) LIKE ${`%${searchTerm.toLocaleLowerCase().replace(' ', '%')}%`}`,
      )
    );

  return results;
};

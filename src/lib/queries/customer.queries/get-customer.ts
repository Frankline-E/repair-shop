import { eq } from 'drizzle-orm';

import { db } from '@/database/index';
import { customers } from '@/database/schema';


export const getCustomer = async(id: string) => {
  console.log('ID: ', id);
  const customer = await db.select().from(customers).where(eq(customers.id, id));
  return customer[0];
};

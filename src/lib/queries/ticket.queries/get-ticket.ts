import { eq } from 'drizzle-orm';

import { db } from '@/database/index';
import { tickets } from '@/database/schema';


export const getTicket = async(id: string) => {
  const ticket = await db.select().from(tickets).where(eq(tickets.id, id));
  return ticket[0];
};

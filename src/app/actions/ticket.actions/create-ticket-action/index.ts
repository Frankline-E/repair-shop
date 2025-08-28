'use server';

import { eq } from 'drizzle-orm';
import { redirect } from 'next/navigation';
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';

import { db } from '@/database';
import { tickets } from '@/database/schema';

import { ActionState, createSafeAction } from '@/lib/create-safe-action';
import { insertTicketSchema, type InsertTicketSchemaType, type SelectTicketSchemaType } from '@/zod-schemas/ticket.schema';

type InputType = InsertTicketSchemaType;
type ReturnType = ActionState<InputType, SelectTicketSchemaType>;

const handler = async (data: InputType): Promise<ReturnType> => {
  // ✅ Await the session object (the function returns a Promise)
  const { isAuthenticated } = await getKindeServerSession();
  const isAuth = await isAuthenticated();

  if (!isAuth) redirect('/login'); // ✅ don't return redirect(), just call it (it throws)

  // New Ticket
    if(data.id === '(New)') {
      const result = await db.insert(tickets).values({
        customerId: data.customerId,
        title: data.title,
        description: data.description,
        tech: data.tech,
      }).returning();

      return { data: result[0] }
      //return { message: `Ticket ID ${result[0].insertedId} created successfully` }
    };

    // Updating Ticket
    const result = await db.update(tickets)
      .set({
        customerId: data.customerId,
        title: data.title,
        description: data.description,
        completed: data.completed,
        tech: data.tech,
      }).where(eq(tickets.id, data.id!)).returning();

    //return { message: `Ticket ID ${result[0].updatedId} updated successfully` }
    return { data: result[0] };
};

export const createTicket = createSafeAction(insertTicketSchema, handler);

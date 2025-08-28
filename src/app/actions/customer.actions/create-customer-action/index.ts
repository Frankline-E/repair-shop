'use server';

import { eq } from 'drizzle-orm';
// import { eq, sql } from 'drizzle-orm';
import { redirect } from 'next/navigation';
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';

import { db } from '@/database';
import { customers } from '@/database/schema';

import { ActionState, createSafeAction } from '@/lib/create-safe-action';
import { insertCustomerSchema, type InsertCustomerSchemaType, type SelectCustomerSchemaType, } from '@/zod-schemas/customer.schema';

type InputType = InsertCustomerSchemaType;
type ReturnType = ActionState<InputType, SelectCustomerSchemaType>;

const handler = async (data: InputType): Promise<ReturnType> => {
  // ✅ Await the session object (the function returns a Promise)
  const { isAuthenticated } = await getKindeServerSession();
  const isAuth = await isAuthenticated();

  if (!isAuth) redirect('/login'); // ✅ don't return redirect(), just call it (it throws)

  // throw Error('Test Error')
  // const fetchData = await fetch('https://jsoplaceholder'); // Testing for fetch errors
  // const query = sql.raw('SELECT * FROM Frankline');
  // const queryData = await db.execute(query);

  // New Customer
  if (data.id === undefined) {
    // ✅ For insert we can return the inserted row with returning()
    const result = await db
      .insert(customers)
      .values({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        address1: data.address1,
        ...(data.address2?.trim() ? { address2: data.address2 } : {}),
        city: data.city,
        state: data.state,
        zip: data.zip,
        ...(data.notes?.trim() ? { notes: data.notes } : {}),
      }).returning(); // return full row(s), not just id, since ReturnType expects SelectCustomerSchemaType

    return { data: result[0] };
  }

  // ✅ Update requires a WHERE clause; otherwise it updates all rows
  const result = await db
    .update(customers)
    .set({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      address1: data.address1,
      address2: data.address2?.trim() ?? null,
      city: data.city,
      state: data.state,
      zip: data.zip,
      notes: data.notes?.trim() ?? null,
    })
    .where(eq(customers.id, data.id))
    .returning(); // return updated rows

  return { data: result[0] };
};

export const createCustomer = createSafeAction(insertCustomerSchema, handler);

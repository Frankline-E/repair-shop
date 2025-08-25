import { z } from 'zod';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';

import { tickets } from '@/database/schema';


export const insertTicketSchema = createInsertSchema(tickets, {
  //id: () => z.union([z.number(), z.literal('(New)')]),
  id: () => z.union([z.uuid(), z.literal('(New)')]),
  title: (schema) => schema.min(1, 'Title is required'),
  description: (schema) => schema.min(1, 'Description is required'),
  // tech: (schema) => schema.tech.email('Invalid email')
  tech: () => z.string().email({ message: 'Invalid email address' }),
});

export const selectTicketSchema = createSelectSchema(tickets);

// ✅ Use z.infer instead of ._type
export type InsertTicketSchemaType = z.infer<typeof insertTicketSchema>;
export type SelectTicketSchemaType = z.infer<typeof selectTicketSchema>;

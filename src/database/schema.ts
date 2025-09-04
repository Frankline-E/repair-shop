import { 
  pgTable, 
  // serial, 
  uuid,
  varchar, 
  boolean, 
  timestamp, 
  // integer, 
  text,
} from 'drizzle-orm/pg-core';
// import { v7 as uuidv7 } from 'uuid';
import { relations } from 'drizzle-orm';


export const customers = pgTable('customers', {
  //id:           serial('id').primaryKey(),
  //id:           text('id').$defaultFn(() => uuid()).primaryKey(),
  id:             uuid('id').primaryKey().defaultRandom(), // Example with defaultRandom
  //id:             uuid('id').primaryKey().$defaultFn(() => uuidv7()), // Example with defaultFn
  //id:           uuid('id').primaryKey().defaultRandom(), // Defines a UUID primary key with a random default value

  firstName:      varchar('first_name').notNull(),
  lastName:       varchar('last_name').notNull(),
  email:          varchar('email').unique().notNull(),
  phone:          varchar('phone').unique().notNull(),
  address1:       varchar('address1').notNull(),
  address2:       varchar('address2'),
  city:           varchar('city').notNull(),
  state:          varchar('state', { length: 20 }).notNull(),
  zip:            varchar('zip', { length: 12 }).notNull(),
  notes:          text('notes'),
  active:         boolean('active').notNull().default(true),

  createdAt:      timestamp('created_at').notNull().defaultNow(),
  updatedAt:      timestamp('updated_at').notNull().defaultNow().$onUpdate(() => new Date()),
});

export const tickets = pgTable('tickets', {
  //id:          serial('id').primaryKey(),
  //id:          text('id').$defaultFn(() => uuid()).primaryKey(),
  id:            uuid('id').primaryKey().defaultRandom(), // Example with defaultRandom
  //id:          uuid('id').primaryKey().$defaultFn(() => uuidv7()), // Example with defaultFn
  //id:          uuid('id').primaryKey().defaultRandom(), // Defines a UUID primary key with a random default value
  
  customerId:    uuid('customer_id').notNull().references(() => customers.id),
  //customerId:  integer('cuctomer_id').notNull().references(() => customers.id),
  title:         varchar('title').notNull(),
  description:   text('description'),
  completed:     boolean('completed').notNull().default(false),
  tech:          varchar('tech').notNull().default('unassigned'),

  createdAt:     timestamp('created_at').notNull().defaultNow(),
  updatedAt:     timestamp('updated_at').notNull().defaultNow().$onUpdate(() => new Date()),
});

// Create Relationships between customers and tickets tables
// Customers can have many Tickets --> One To Many Relationships
export const customersRelations = relations(customers, ({ many }) => ({
  tickets: many(tickets),
}));

// Tickets can only have one Customer --> One To One Relationships
export const ticketsRelations = relations(tickets, ({ one }) => ({
  customer: one(customers, { // Tickets table customerId fields references Customer tables id field
    fields: [ tickets.customerId ],
    references: [ customers.id ]
  }),
}));

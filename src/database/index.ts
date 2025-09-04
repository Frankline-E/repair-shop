import { config } from 'dotenv';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';


if(process.env.NODE_ENV === 'development') config({ path: '.env.local' });

const sql = neon(process.env.DATABASE_URL!);
// logger
// db = drizzle(sql, { logger: true })
const db = drizzle(sql);

export { db };

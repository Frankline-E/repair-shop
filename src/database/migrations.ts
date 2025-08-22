import { db } from './index';
import { migrate } from 'drizzle-orm/neon-http/migrator';


const main = async() => {
  try {
    await migrate(db, { migrationsFolder: 'src/database/migrations' });
    console.log('Migration completed successfully.');
  } catch (error) {
    console.error('ERROR during migration: ', error);
    process.exit(1);
  }
};

main();

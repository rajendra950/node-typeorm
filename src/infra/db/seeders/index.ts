import { connectPostgres, disconnectDatabases } from '../index';
import { seedUsers } from './userSeeder';
import { logConsole } from '../../../utils/logger';

async function runSeeders() {
  try {
    logConsole.info('Starting database seeding...');

    // Connect to database
    await connectPostgres();

    // Run seeders
    await seedUsers();

    logConsole.info('Database seeding completed successfully');
  } catch (error) {
    logConsole.error('Error during seeding', error);
    process.exit(1);
  } finally {
    await disconnectDatabases();
    process.exit(0);
  }
}

runSeeders();


import { PostgresDataSource } from '../index';
import { UserEntity } from '../../../application/user/entities/user.entity';
import { hashPassword } from '../../../utils/helpers';
import { logConsole } from '../../../utils/logger';

export const seedUsers = async () => {
  try {
    const userRepository = PostgresDataSource.getRepository(UserEntity);

    // Check if users already exist
    const existingUsers = await userRepository.count();
    if (existingUsers > 0) {
      logConsole.info('Users already seeded. Skipping...');
      return;
    }

    // Create 10 dummy users
    const dummyUsers = [
      {
        firstName: 'John',
        lastName: 'Doe',
        emailId: 'john.doe@example.com',
        password: await hashPassword('Password123!'),
        mobileNo: '+1234567890',
        isActive: true,
        isEmailVerified: true,
      },
      {
        firstName: 'Jane',
        lastName: 'Smith',
        emailId: 'jane.smith@example.com',
        password: await hashPassword('Password123!'),
        mobileNo: '+1234567891',
        isActive: true,
        isEmailVerified: true,
      },
      {
        firstName: 'Michael',
        lastName: 'Johnson',
        emailId: 'michael.johnson@example.com',
        password: await hashPassword('Password123!'),
        mobileNo: '+1234567892',
        isActive: true,
        isEmailVerified: false,
      },
      {
        firstName: 'Emily',
        lastName: 'Williams',
        emailId: 'emily.williams@example.com',
        password: await hashPassword('Password123!'),
        mobileNo: '+1234567893',
        isActive: true,
        isEmailVerified: true,
      },
      {
        firstName: 'David',
        lastName: 'Brown',
        emailId: 'david.brown@example.com',
        password: await hashPassword('Password123!'),
        mobileNo: '+1234567894',
        isActive: true,
        isEmailVerified: true,
      },
      {
        firstName: 'Sarah',
        lastName: 'Davis',
        emailId: 'sarah.davis@example.com',
        password: await hashPassword('Password123!'),
        mobileNo: '+1234567895',
        isActive: false,
        isEmailVerified: false,
      },
      {
        firstName: 'Robert',
        lastName: 'Miller',
        emailId: 'robert.miller@example.com',
        password: await hashPassword('Password123!'),
        mobileNo: '+1234567896',
        isActive: true,
        isEmailVerified: true,
      },
      {
        firstName: 'Lisa',
        lastName: 'Wilson',
        emailId: 'lisa.wilson@example.com',
        password: await hashPassword('Password123!'),
        mobileNo: '+1234567897',
        isActive: true,
        isEmailVerified: true,
      },
      {
        firstName: 'James',
        lastName: 'Moore',
        emailId: 'james.moore@example.com',
        password: await hashPassword('Password123!'),
        mobileNo: '+1234567898',
        isActive: true,
        isEmailVerified: false,
      },
      {
        firstName: 'Amanda',
        lastName: 'Taylor',
        emailId: 'amanda.taylor@example.com',
        password: await hashPassword('Password123!'),
        mobileNo: '+1234567899',
        isActive: true,
        isEmailVerified: true,
      },
    ];

    // Insert users
    await userRepository.save(dummyUsers);
    logConsole.info(`Successfully seeded ${dummyUsers.length} users`);
  } catch (error) {
    logConsole.error('Error seeding users', error);
    throw error;
  }
};


import { z } from 'zod';

// Create User DTO
export const CreateUserDtoSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email format'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  mobileNo: z.string().min(10, 'Mobile number must be at least 10 digits'),
});

export type CreateUserDto = z.infer<typeof CreateUserDtoSchema>;

// Update User DTO
export const UpdateUserDtoSchema = z.object({
  firstName: z.string().min(2).optional(),
  lastName: z.string().min(2).optional(),
  mobileNo: z.string().min(10).optional(),
});

export type UpdateUserDto = z.infer<typeof UpdateUserDtoSchema>;

// Get Users Query DTO
export const GetUsersQueryDtoSchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  search: z.string().optional(),
  isActive: z.enum(['true', 'false']).optional(),
  sortBy: z.enum(['creationDate', 'firstName', 'lastName', 'email']).optional(),
  sortOrder: z.enum(['ASC', 'DESC']).optional(),
});

export type GetUsersQueryDto = z.infer<typeof GetUsersQueryDtoSchema>;

// User ID Param DTO
export const UserIdParamDtoSchema = z.object({
  userId: z.string().uuid('Invalid user ID format'),
});

export type UserIdParamDto = z.infer<typeof UserIdParamDtoSchema>;


import { Like } from 'typeorm';
import { PostgresDataSource } from '../../infra/db';
import { UserEntity } from './entities/user.entity';
import { CreateUserDto, UpdateUserDto, GetUsersQueryDto } from './dto/user.dto';
import { hashPassword, sanitizeUser, parsePagination, formatPaginationResponse } from '../../utils/helpers';
import { USER_MESSAGES } from '../../utils/common';
import { logConsole } from '../../utils/logger';

export class UserService {
  private userRepository = PostgresDataSource.getRepository(UserEntity);

  /**
   * Get all users with pagination and filters
   */
  async getUsers(query: GetUsersQueryDto) {
    const { page, limit, search, isActive, sortBy = 'creationDate', sortOrder = 'DESC' } = query;

    // Parse pagination
    const pagination = parsePagination(page, limit);

    // Build where clause
    const where: any = {};

    if (search) {
      where.firstName = Like(`%${search}%`);
    }

    if (isActive !== undefined) {
      where.isActive = isActive === 'true';
    }

    // Get users
    const [users, total] = await this.userRepository.findAndCount({
      where,
      skip: pagination.skip,
      take: pagination.limit,
      order: {
        [sortBy]: sortOrder,
      },
    });

    // Sanitize users
    const sanitizedUsers = users.map((user) => sanitizeUser(user));

    logConsole.info('Users fetched successfully', { total, page: pagination.page });

    return formatPaginationResponse(sanitizedUsers, total, pagination.page, pagination.limit);
  }

  /**
   * Get user by ID
   */
  async getUserById(userId: string) {
    const user = await this.userRepository.findOne({
      where: { userId },
    });

    if (!user) {
      throw new Error(USER_MESSAGES.USER_NOT_FOUND);
    }

    return sanitizeUser(user);
  }

  /**
   * Create user
   */
  async createUser(createUserDto: CreateUserDto) {
    const { email, password, firstName, lastName, mobileNo } = createUserDto;

    // Check if user exists
    const existingUser = await this.userRepository.findOne({
      where: { emailId: email },
    });

    if (existingUser) {
      throw new Error(USER_MESSAGES.EMAIL_ALREADY_EXISTS);
    }

    // Check if mobile exists
    const existingMobile = await this.userRepository.findOne({
      where: { mobileNo },
    });

    if (existingMobile) {
      throw new Error(USER_MESSAGES.MOBILE_ALREADY_EXISTS);
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const newUser = this.userRepository.create({
      firstName,
      lastName,
      emailId: email,
      password: hashedPassword,
      mobileNo,
      isActive: true,
      isEmailVerified: false,
    });

    await this.userRepository.save(newUser);

    logConsole.info('User created successfully', { userId: newUser.userId, email });

    return sanitizeUser(newUser);
  }

  /**
   * Update user
   */
  async updateUser(userId: string, updateUserDto: UpdateUserDto) {
    const user = await this.userRepository.findOne({
      where: { userId },
    });

    if (!user) {
      throw new Error(USER_MESSAGES.USER_NOT_FOUND);
    }

    // Check if mobile number is being changed and already exists
    if (updateUserDto.mobileNo && updateUserDto.mobileNo !== user.mobileNo) {
      const existingMobile = await this.userRepository.findOne({
        where: { mobileNo: updateUserDto.mobileNo },
      });

      if (existingMobile) {
        throw new Error(USER_MESSAGES.MOBILE_ALREADY_EXISTS);
      }
    }

    // Update user
    Object.assign(user, updateUserDto);
    await this.userRepository.save(user);

    logConsole.info('User updated successfully', { userId });

    return sanitizeUser(user);
  }

  /**
   * Delete user (soft delete)
   */
  async deleteUser(userId: string) {
    const user = await this.userRepository.findOne({
      where: { userId },
    });

    if (!user) {
      throw new Error(USER_MESSAGES.USER_NOT_FOUND);
    }

    // Soft delete - just deactivate the user
    user.isActive = false;
    await this.userRepository.save(user);

    logConsole.info('User deleted successfully', { userId });

    return {
      message: USER_MESSAGES.USER_DELETED,
    };
  }

  /**
   * Get user statistics
   */
  async getUserStats() {
    const totalUsers = await this.userRepository.count();
    const activeUsers = await this.userRepository.count({
      where: { isActive: true },
    });
    const verifiedUsers = await this.userRepository.count({
      where: { isEmailVerified: true },
    });

    return {
      totalUsers,
      activeUsers,
      inactiveUsers: totalUsers - activeUsers,
      verifiedUsers,
      unverifiedUsers: totalUsers - verifiedUsers,
    };
  }
}

export default new UserService();


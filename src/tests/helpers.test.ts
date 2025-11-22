import {
  hashPassword,
  comparePassword,
  isValidEmail,
  isValidPhone,
  parsePagination,
  formatPaginationResponse,
  isEmpty,
} from '../utils/helpers';

describe('Helper Functions Tests', () => {
  describe('Password Functions', () => {
    it('should hash password', async () => {
      const password = 'TestPassword123!';
      const hash = await hashPassword(password);
      
      expect(hash).toBeDefined();
      expect(hash).not.toBe(password);
      expect(hash.length).toBeGreaterThan(0);
    });

    it('should compare password correctly', async () => {
      const password = 'TestPassword123!';
      const hash = await hashPassword(password);
      
      const isMatch = await comparePassword(password, hash);
      expect(isMatch).toBe(true);
      
      const isNotMatch = await comparePassword('WrongPassword', hash);
      expect(isNotMatch).toBe(false);
    });
  });

  describe('Validation Functions', () => {
    it('should validate email correctly', () => {
      expect(isValidEmail('test@example.com')).toBe(true);
      expect(isValidEmail('invalid-email')).toBe(false);
      expect(isValidEmail('test@')).toBe(false);
      expect(isValidEmail('@example.com')).toBe(false);
    });

    it('should validate phone number', () => {
      expect(isValidPhone('+1234567890')).toBe(true);
      expect(isValidPhone('1234567890')).toBe(true);
      expect(isValidPhone('123')).toBe(false);
      expect(isValidPhone('abc')).toBe(false);
    });
  });

  describe('Pagination Functions', () => {
    it('should parse pagination parameters', () => {
      const result1 = parsePagination('2', '20');
      expect(result1.page).toBe(2);
      expect(result1.limit).toBe(20);
      expect(result1.skip).toBe(20);

      const result2 = parsePagination(undefined, undefined);
      expect(result2.page).toBe(1);
      expect(result2.limit).toBe(10);
      expect(result2.skip).toBe(0);
    });

    it('should handle invalid pagination parameters', () => {
      const result = parsePagination('-1', '0');
      expect(result.page).toBe(1);
      expect(result.limit).toBe(10);
    });

    it('should format pagination response', () => {
      const data = [{ id: 1 }, { id: 2 }];
      const result = formatPaginationResponse(data, 50, 2, 10);
      
      expect(result.data).toEqual(data);
      expect(result.pagination.total).toBe(50);
      expect(result.pagination.page).toBe(2);
      expect(result.pagination.limit).toBe(10);
      expect(result.pagination.totalPages).toBe(5);
      expect(result.pagination.hasNext).toBe(true);
      expect(result.pagination.hasPrev).toBe(true);
    });
  });

  describe('isEmpty Function', () => {
    it('should check if value is empty', () => {
      expect(isEmpty(null)).toBe(true);
      expect(isEmpty(undefined)).toBe(true);
      expect(isEmpty('')).toBe(true);
      expect(isEmpty('   ')).toBe(true);
      expect(isEmpty([])).toBe(true);
      expect(isEmpty({})).toBe(true);
      
      expect(isEmpty('test')).toBe(false);
      expect(isEmpty([1, 2])).toBe(false);
      expect(isEmpty({ a: 1 })).toBe(false);
      expect(isEmpty(0)).toBe(false);
    });
  });
});


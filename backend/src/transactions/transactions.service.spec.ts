import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { BadRequestException } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { Transaction, TransactionType } from './transaction.schema';
import { UsersService } from '../users/users.service';

describe('TransactionsService', () => {
  let service: TransactionsService;
  let usersService: UsersService;

  const mockUser = {
    _id: '123',
    email: 'test@example.com',
    balance: 100,
  };

  const mockTransaction = {
    _id: 'tx1',
    userId: '123',
    type: TransactionType.DEPOSIT,
    amount: 50,
    balanceAfter: 150,
    createdAt: new Date(),
    save: jest.fn().mockResolvedValue(this),
  };

  const mockTransactionModel = {
    new: jest.fn().mockResolvedValue(mockTransaction),
    constructor: jest.fn().mockResolvedValue(mockTransaction),
    find: jest.fn(),
    findOne: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
    countDocuments: jest.fn(),
    exec: jest.fn(),
    sort: jest.fn().mockReturnThis(),
    skip: jest.fn().mockReturnThis(),
    limit: jest.fn().mockReturnThis(),
    save: jest.fn(),
  };

  const mockUsersService = {
    findById: jest.fn(),
    updateBalance: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TransactionsService,
        {
          provide: getModelToken(Transaction.name),
          useValue: mockTransactionModel,
        },
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
      ],
    }).compile();

    service = module.get<TransactionsService>(TransactionsService);
    usersService = module.get<UsersService>(UsersService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createTransaction', () => {
    it('should create a deposit transaction', async () => {
      const input = {
        type: TransactionType.DEPOSIT,
        amount: 50,
      };

      mockUsersService.findById.mockResolvedValue(mockUser);
      mockUsersService.updateBalance.mockResolvedValue({
        ...mockUser,
        balance: 150,
      });

      mockTransactionModel.new = jest.fn().mockImplementation((data) => ({
        ...data,
        save: jest.fn().mockResolvedValue({
          ...data,
          _id: 'tx1',
          createdAt: new Date(),
        }),
      }));

      const result = await service.createTransaction('123', input);

      expect(mockUsersService.findById).toHaveBeenCalledWith('123');
      expect(mockUsersService.updateBalance).toHaveBeenCalledWith('123', 150);
    });

    it('should create a withdrawal transaction', async () => {
      const input = {
        type: TransactionType.WITHDRAWAL,
        amount: 50,
      };

      mockUsersService.findById.mockResolvedValue(mockUser);
      mockUsersService.updateBalance.mockResolvedValue({
        ...mockUser,
        balance: 50,
      });

      mockTransactionModel.new = jest.fn().mockImplementation((data) => ({
        ...data,
        save: jest.fn().mockResolvedValue({
          ...data,
          _id: 'tx1',
          createdAt: new Date(),
        }),
      }));

      const result = await service.createTransaction('123', input);

      expect(mockUsersService.findById).toHaveBeenCalledWith('123');
      expect(mockUsersService.updateBalance).toHaveBeenCalledWith('123', 50);
    });

    it('should throw BadRequestException when withdrawal exceeds balance', async () => {
      const input = {
        type: TransactionType.WITHDRAWAL,
        amount: 200,
      };

      mockUsersService.findById.mockResolvedValue(mockUser);

      await expect(service.createTransaction('123', input)).rejects.toThrow(
        BadRequestException,
      );
    });
  });

  describe('getBalance', () => {
    it('should return user balance', async () => {
      mockUsersService.findById.mockResolvedValue(mockUser);

      const result = await service.getBalance('123');

      expect(result).toBe(100);
      expect(mockUsersService.findById).toHaveBeenCalledWith('123');
    });
  });
});

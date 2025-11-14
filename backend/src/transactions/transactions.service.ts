import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Transaction, TransactionDocument, TransactionType } from './transaction.schema';
import { UsersService } from '../users/users.service';
import { CreateTransactionInput } from './dto/create-transaction.input';
import { TransactionsFilterInput } from './dto/transactions-filter.input';
import { TransactionsResponse, PaginationInfo } from './dto/transactions-response';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectModel(Transaction.name) private transactionModel: Model<TransactionDocument>,
    private usersService: UsersService,
  ) {}

  async createTransaction(
    userId: string,
    input: CreateTransactionInput,
  ): Promise<Transaction> {
    const user = await this.usersService.findById(userId);

    let newBalance = user.balance;

    if (input.type === TransactionType.DEPOSIT) {
      newBalance += input.amount;
    } else if (input.type === TransactionType.WITHDRAWAL) {
      if (user.balance < input.amount) {
        throw new BadRequestException('Insufficient balance');
      }
      newBalance -= input.amount;
    }

    // Update user balance
    await this.usersService.updateBalance(userId, newBalance);

    // Create transaction record
    const transaction = new this.transactionModel({
      userId,
      type: input.type,
      amount: input.amount,
      balanceAfter: newBalance,
    });

    return transaction.save();
  }

  async getTransactions(
    userId: string,
    filter: TransactionsFilterInput,
  ): Promise<TransactionsResponse> {
    const { type, page = 1, limit = 10 } = filter;

    const query: any = { userId };
    if (type) {
      query.type = type;
    }

    const skip = (page - 1) * limit;

    const [transactions, total] = await Promise.all([
      this.transactionModel
        .find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      this.transactionModel.countDocuments(query).exec(),
    ]);

    const totalPages = Math.ceil(total / limit);

    const pagination: PaginationInfo = {
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    };

    return {
      transactions,
      pagination,
    };
  }

  async getBalance(userId: string): Promise<number> {
    const user = await this.usersService.findById(userId);
    return user.balance;
  }
}

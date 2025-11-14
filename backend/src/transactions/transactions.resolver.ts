import { Resolver, Mutation, Query, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { Transaction } from './transaction.schema';
import { CreateTransactionInput } from './dto/create-transaction.input';
import { TransactionsFilterInput } from './dto/transactions-filter.input';
import { TransactionsResponse } from './dto/transactions-response';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User } from '../users/user.schema';

@Resolver(() => Transaction)
@UseGuards(GqlAuthGuard)
export class TransactionsResolver {
  constructor(private transactionsService: TransactionsService) {}

  @Mutation(() => Transaction)
  async createTransaction(
    @CurrentUser() user: User,
    @Args('input') input: CreateTransactionInput,
  ): Promise<Transaction> {
    return this.transactionsService.createTransaction(user._id, input);
  }

  @Query(() => TransactionsResponse)
  async getTransactions(
    @CurrentUser() user: User,
    @Args('filter', { nullable: true }) filter?: TransactionsFilterInput,
  ): Promise<TransactionsResponse> {
    return this.transactionsService.getTransactions(user._id, filter || {});
  }

  @Query(() => Number)
  async getBalance(@CurrentUser() user: User): Promise<number> {
    return this.transactionsService.getBalance(user._id);
  }
}

import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Transaction } from '../transaction.schema';

@ObjectType()
export class PaginationInfo {
  @Field(() => Int)
  total: number;

  @Field(() => Int)
  page: number;

  @Field(() => Int)
  limit: number;

  @Field(() => Int)
  totalPages: number;

  @Field()
  hasNextPage: boolean;

  @Field()
  hasPreviousPage: boolean;
}

@ObjectType()
export class TransactionsResponse {
  @Field(() => [Transaction])
  transactions: Transaction[];

  @Field(() => PaginationInfo)
  pagination: PaginationInfo;
}

import { InputType, Field, Int } from '@nestjs/graphql';
import { IsOptional, IsEnum, Min } from 'class-validator';
import { TransactionType } from '../transaction.schema';

@InputType()
export class TransactionsFilterInput {
  @Field(() => TransactionType, { nullable: true })
  @IsOptional()
  @IsEnum(TransactionType)
  type?: TransactionType;

  @Field(() => Int, { nullable: true, defaultValue: 1 })
  @IsOptional()
  @Min(1)
  page?: number = 1;

  @Field(() => Int, { nullable: true, defaultValue: 10 })
  @IsOptional()
  @Min(1)
  limit?: number = 10;
}

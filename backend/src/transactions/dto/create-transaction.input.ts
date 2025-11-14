import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsPositive, IsEnum } from 'class-validator';
import { TransactionType } from '../transaction.schema';

@InputType()
export class CreateTransactionInput {
  @Field(() => TransactionType)
  @IsEnum(TransactionType)
  @IsNotEmpty()
  type: TransactionType;

  @Field()
  @IsPositive()
  @IsNotEmpty()
  amount: number;
}

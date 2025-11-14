import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Field, ObjectType, ID, registerEnumType } from '@nestjs/graphql';
import { User } from '../users/user.schema';

export enum TransactionType {
  DEPOSIT = 'DEPOSIT',
  WITHDRAWAL = 'WITHDRAWAL',
}

registerEnumType(TransactionType, {
  name: 'TransactionType',
});

export type TransactionDocument = Transaction & Document;

@ObjectType()
@Schema({ timestamps: true })
export class Transaction {
  @Field(() => ID)
  _id: string;

  @Field(() => ID)
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId | User;

  @Field(() => TransactionType)
  @Prop({ required: true, enum: TransactionType })
  type: TransactionType;

  @Field()
  @Prop({ required: true, min: 0 })
  amount: number;

  @Field()
  @Prop({ required: true })
  balanceAfter: number;

  @Field()
  @Prop({ default: Date.now })
  createdAt: Date;

  @Field()
  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const TransactionSchema = SchemaFactory.createForClass(Transaction);

// Indexes for efficient queries
TransactionSchema.index({ userId: 1, createdAt: -1 });
TransactionSchema.index({ userId: 1, type: 1 });

import { ObjectType, Field } from '@nestjs/graphql';
import { User } from '../../users/user.schema';

@ObjectType()
export class AuthResponse {
  @Field()
  accessToken: string;

  @Field(() => User)
  user: User;
}

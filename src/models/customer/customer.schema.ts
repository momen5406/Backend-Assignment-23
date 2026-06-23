import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { GENDER } from 'src/common/enum/gender.enum';

@Schema({ timestamps: true, discriminatorKey: 'role' })
export class Customer {
  _id: Types.ObjectId;
  username: string;
  email: string;
  password: string;
  phoneNumber: string;

  @Prop({ type: String })
  address: string;

  @Prop({ type: String, enum: GENDER, default: GENDER.male })
  gender: GENDER;
}

export const customerSchema = SchemaFactory.createForClass(Customer);

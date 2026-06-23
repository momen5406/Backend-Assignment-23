import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { PROVIDER } from 'src/common/enum/provider.enum';
import { SYS_ROLE } from 'src/common/enum/role.enum';

@Schema({ timestamps: true, discriminatorKey: 'role' })
export class User {
  _id: Types.ObjectId;

  @Prop({ type: String, required: true, minLength: 2, maxLength: 20 })
  username: string;

  @Prop({ type: String, required: true, unique: true })
  email: string;

  @Prop({
    type: String,
    required: function (this: User) {
      return this.provider === PROVIDER.system;
    },
  })
  password: string;

  @Prop({ type: String })
  phoneNumber: string;

  @Prop({ type: String, enum: PROVIDER, default: PROVIDER.system })
  provider: PROVIDER;

  @Prop({ type: String, enum: SYS_ROLE, default: SYS_ROLE.USER })
  role: SYS_ROLE;
}

export const userSchema = SchemaFactory.createForClass(User);

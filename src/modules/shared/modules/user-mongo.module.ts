import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AdminRepository } from 'src/models/admin/admin.repository';
import { Admin, adminSchema } from 'src/models/admin/admin.schema';
import { CustomerRepository } from 'src/models/customer/customer.repository';
import { Customer, customerSchema } from 'src/models/customer/customer.schema';
import { UserRepository } from 'src/models/user/user.repository';
import { User, userSchema } from 'src/models/user/user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: User.name,
        schema: userSchema,
        discriminators: [
          { name: Admin.name, schema: adminSchema },
          { name: Customer.name, schema: customerSchema },
        ],
      },
    ]),
  ],
  controllers: [],
  providers: [UserRepository, AdminRepository, CustomerRepository],
  exports: [CustomerRepository, UserRepository, AdminRepository],
})
export class UserMongoModule {}

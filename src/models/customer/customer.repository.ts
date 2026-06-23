import { ICustomer } from 'src/common/interface/user.interface';
import { AbstractRepository } from '../abstract.repository';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { Customer } from './customer.schema';

@Injectable()
export class CustomerRepository extends AbstractRepository<ICustomer> {
  constructor(@InjectModel(Customer.name) customerModel: Model<ICustomer>) {
    super(customerModel);
  }
}

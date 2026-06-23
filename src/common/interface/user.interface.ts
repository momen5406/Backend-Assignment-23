import { GENDER } from '../enum/gender.enum';
import { PROVIDER } from '../enum/provider.enum';
import { SYS_ROLE } from '../enum/role.enum';

export interface IUser {
  username: string;
  email: string;
  password: string;
  phoneNumber: string;
  provider: PROVIDER;
  role: SYS_ROLE;
}

export interface IAdmin {
  username: string;
  email: string;
  password: string;
  phoneNumber: string;
  isActive: boolean;
}

export interface ICustomer {
  username: string;
  email: string;
  password: string;
  phoneNumber: string;
  address: string;
  gender: GENDER;
}

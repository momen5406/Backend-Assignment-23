import { CustomerRepository } from './../../models/customer/customer.repository';
import { RegisterDTO } from './dto/register.dto';
import { LoginDTO } from './dto/login.dto';
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Types } from 'mongoose';

@Injectable()
export class AuthService {
  constructor(
    private readonly customerRepository: CustomerRepository,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDTO: RegisterDTO) {
    const customerExist = await this.customerRepository.getOne({
      email: registerDTO.email,
    });
    if (customerExist) throw new ConflictException('User Already Exist!');
    return await this.customerRepository.create(registerDTO);
  }

  async login(loginDTO: LoginDTO) {
    const customer = await this.customerRepository.getOne({
      email: loginDTO.email,
    });
    if (!customer) throw new NotFoundException('User not found!');

    const accessToken = this.jwtService.sign({
      sub: customer._id,
      role: customer['role'],
    });
    const refreshToken = this.jwtService.sign(
      {
        sub: customer._id,
        role: customer['role'],
      },
      { expiresIn: '7d' },
    );

    return { accessToken, refreshToken };
  }

  async getProfile(userId: Types.ObjectId) {
    return await this.customerRepository.getOne({ _id: userId });
  }
}

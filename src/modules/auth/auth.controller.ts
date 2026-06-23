import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDTO } from './dto/register.dto';
import { LoginDTO } from './dto/login.dto';
import { AuthGuard } from 'src/common/gaurd/authentication.guard';
import { User } from 'src/common/decorators/user.decorator';
import { isPublic } from 'src/common/decorators/public.decorator';

@UseGuards(AuthGuard)
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @isPublic()
  async register(@Body() registerDTO: RegisterDTO) {
    const createdUser = await this.authService.register(registerDTO);
    return {
      message: 'User Created Succesfully!',
      success: true,
      data: { createdUser },
    };
  }

  @Post('login')
  @isPublic()
  async login(@Body() loginDTO: LoginDTO) {
    const tokens = await this.authService.login(loginDTO);
    return {
      message: 'Succesfull login!',
      success: true,
      data: { tokens },
    };
  }

  @Get('profile/me')
  async getProfile(@User() user: any) {
    const customer = await this.authService.getProfile(user.sub);
    return {
      message: 'Succesfull login!',
      success: true,
      data: customer,
    };
  }
}

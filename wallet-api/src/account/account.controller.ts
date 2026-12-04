import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import { AccountService } from './account.service';
import { Account } from './account.entity';
import { CreateAccountDto } from './dto/create-account-dto';
import { AmountDto } from './dto/amount-dto';

@Controller('accounts')
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Get(':id')
  findOne(@Param('id') id: string): Account {
    return this.accountService.findOne(id);
  }

  @Get()
  findAll(): Account[] {
    return this.accountService.findAll();
  }

  @Post()
  create(@Body() createAccountDto: CreateAccountDto): Account {
    return this.accountService.create(createAccountDto);
  }

  @Post(':id/deposit')
  @HttpCode(HttpStatus.OK)
  deposit(@Param('id') id: string, @Body() amountDto: AmountDto): Account {
    return this.accountService.deposit(id, amountDto);
  }

  @Post(':id/withdraw')
  @HttpCode(HttpStatus.OK)
  withdraw(@Param('id') id: string, @Body() amountDto: AmountDto): Account {
    return this.accountService.withdraw(id, amountDto);
  }
}

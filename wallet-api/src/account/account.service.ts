import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Account } from './account.entity';
import { CreateAccountDto } from './dto/create-account-dto';
import { randomUUID } from 'node:crypto';
import { AmountDto } from './dto/amount-dto';

@Injectable()
export class AccountService {
  private accounts: Account[] = [];

  findAll(): Account[] {
    if (!this.accounts.length) {
      throw new NotFoundException(`No Account found`);
    }
    return this.accounts;
  }

  findOne(id: string) {
    const account = this.accounts.find((ac) => ac.id === id);
    if (!account) {
      throw new NotFoundException(`Account with id ${id} not found`);
    }
    return account;
  }

  create(createAccountDto: CreateAccountDto): Account {
    const account: Account = {
      id: randomUUID(),
      owner: createAccountDto.owner,
      balance: 0,
    };
    this.accounts.push(account);
    return account;
  }

  deposit(id: string, amountDto: AmountDto) {
    const account = this.findOne(id);
    const deposit = amountDto.amount;

    if (!this.isAmountValid(amountDto.amount)) {
      throw new BadRequestException(
        'Deposit must be a whole number greater than 0',
      );
    }

    account.balance += deposit;
    return account;
  }

  withdraw(id: string, amountDto: AmountDto) {
    const account = this.findOne(id);
    const withdrawAmount = amountDto.amount;

    if (!this.isAmountValid(amountDto.amount)) {
      throw new BadRequestException(
        'Amount must be a whole number greater than 0',
      );
    }

    if (withdrawAmount > account.balance) {
      throw new BadRequestException('Insufficient funds');
    }

    account.balance -= withdrawAmount;
    return account;
  }

  private isAmountValid(amount: number) {
    return Number.isInteger(amount) && amount > 0;
  }
}

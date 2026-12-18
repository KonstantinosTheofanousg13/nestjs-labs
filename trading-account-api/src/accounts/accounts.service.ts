import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Account } from './account.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AccountsService {
  constructor(
    @InjectRepository(Account) private readonly accounts: Repository<Account>,
  ) {}

  async findOne(id: string): Promise<Account> {
    const account = await this.accounts.findOneBy({ id });
    if (account === null) {
      throw new NotFoundException(`Account ${id} not found`);
    }
    return account;
  }
}

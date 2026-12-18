import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Account } from './account.entity';
import { DataSource, Repository } from 'typeorm';
import { sleep } from './helper/sleep';

@Injectable()
export class AccountsService {
  constructor(
    @InjectRepository(Account) private readonly accounts: Repository<Account>,
    private readonly dataSource: DataSource,
  ) {}

  async findOne(id: string): Promise<Account> {
    const account = await this.accounts.findOneBy({ id });
    if (account === null) {
      throw new NotFoundException(`Account ${id} not found`);
    }
    return account;
  }

  async withdraw(id: string, amount: number): Promise<Account> {
    const account = await this.findOne(id);
    const balance = Number(account.balance);
    if (balance < amount) {
      throw new BadRequestException('Insufficient balance');
    }
    await sleep(200);
    await this.accounts.update(id, {
      balance: String(balance - amount),
    });
    return this.findOne(id);
  }

  withdrawLocked(id: string, amount: number) {
    return this.dataSource.transaction(async (manager) => {
      const account = await manager.findOne(Account, {
        where: { id },
        lock: { mode: 'pessimistic_write' },
      });
      if (account === null) {
        throw new NotFoundException(`Account ${id} not found`);
      }

      const balance = Number(account.balance);
      if (balance < amount) {
        throw new BadRequestException('Insufficient balance');
      }

      await sleep(200);
      await manager.update(
        Account,
        { id },
        { balance: String(balance - amount) },
      );
      return manager.findOneByOrFail(Account, { id });
    });
  }

  async withdrawAtomic(id: string, amount: number): Promise<Account> {
    const result = await this.accounts
      .createQueryBuilder()
      .update(Account)
      .set({ balance: () => 'balance - :amount' })
      .where('id = :id AND balance >= :amount', { id, amount })
      .execute();

    if (result.affected === 0) {
      await this.findOne(id);
      throw new BadRequestException('Insufficient balance');
    }
    return this.findOne(id);
  }
}

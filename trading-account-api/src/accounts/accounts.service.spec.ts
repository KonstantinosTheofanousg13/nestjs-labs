import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { Account } from './account.entity';
import { AccountsService } from './accounts.service';
import { BadRequestException, NotFoundException } from '@nestjs/common';

describe('AccountsService', () => {
  let service: AccountsService;
  const repo = { findOneBy: jest.fn(), update: jest.fn() };

  beforeEach(async () => {
    jest.resetAllMocks();

    const module = await Test.createTestingModule({
      providers: [
        AccountsService,
        { provide: getRepositoryToken(Account), useValue: repo },
        { provide: DataSource, useValue: {} },
      ],
    }).compile();

    service = module.get(AccountsService);
  });

  it('throws NotFound when the account does not exist', async () => {
    repo.findOneBy.mockResolvedValue(null);

    await expect(service.withdraw('1', 80)).rejects.toThrow(NotFoundException);
  });

  it('throws BadRequest and does not update when balance is too low', async () => {
    repo.findOneBy.mockResolvedValue({ id: '1', balance: '50.0000' });

    await expect(service.withdraw('1', 80)).rejects.toThrow(
      BadRequestException,
    );

    expect(repo.update).not.toHaveBeenCalled();
  });

  it('withdraws and saves the new balance', async () => {
    repo.findOneBy
      .mockResolvedValueOnce({ id: '1', balance: '100.0000' })
      .mockResolvedValueOnce({ id: '1', balance: '20.0000' });

    const result = await service.withdraw('1', 80);

    expect(repo.update).toHaveBeenCalledWith('1', { balance: '20' });
    expect(result.balance).toBe('20.0000');
  });
});

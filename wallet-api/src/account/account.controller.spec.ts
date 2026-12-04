import { AccountController } from './account.controller';
import { Test, TestingModule } from '@nestjs/testing';
import { AccountService } from './account.service';
import { Account } from './account.entity';
import { NotFoundException } from '@nestjs/common';

describe('AccountController', () => {
  let controller: AccountController;
  let accountService: {
    create: jest.Mock;
    findOne: jest.Mock;
    deposit: jest.Mock;
  };
  const account: Account = { id: 'u1', owner: 'test', balance: 0 };

  beforeEach(async () => {
    accountService = {
      create: jest.fn(),
      findOne: jest.fn(),
      deposit: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AccountController],
      providers: [{ provide: AccountService, useValue: accountService }],
    }).compile();

    controller = module.get(AccountController);
  });

  it('create return its result', () => {
    accountService.create.mockReturnValue(account);
    const creatAccountDto = { owner: 'test' };
    const result = controller.create(creatAccountDto);
    expect(result).toBe(account);
    expect(accountService.create).toHaveBeenCalledWith(creatAccountDto);
  });

  it('findOne should return the account', () => {
    accountService.findOne.mockReturnValue(account);
    const accountId = 'u1';
    const result = controller.findOne(accountId);
    expect(result).toBe(account);
    expect(accountService.findOne).toHaveBeenCalledWith(accountId);
  });

  it('deposit should return the account', () => {
    accountService.deposit.mockReturnValue(account);
    const depositAmountDto = { amount: 500 };
    const accountId = 'u1';
    const result = controller.deposit(accountId, depositAmountDto);
    expect(result).toBe(account);
    expect(accountService.deposit).toHaveBeenCalledWith(
      accountId,
      depositAmountDto,
    );
  });

  it('findOne lets the NotFoundException from the service through', () => {
    accountService.findOne.mockImplementation(() => {
      throw new NotFoundException();
    });
    expect(() => controller.findOne('unknown')).toThrow(NotFoundException);
  });
});

import { AccountService } from './account.service';
import { BadRequestException, NotFoundException } from '@nestjs/common';

describe('Account Service', () => {
  let service: AccountService;

  beforeEach(() => {
    service = new AccountService();
  });

  it('Creates an account with the owner and a zero balance', () => {
    const dto = { owner: 'clayman' };
    const account = service.create(dto);

    expect(account.id).toBeDefined();
    expect(account.owner).toBe('clayman');
    expect(account.balance).toBe(0);
  });

  it('FindAll accounts throw exception if no account found', () => {
    expect(() => {
      service.findAll();
    }).toThrow(NotFoundException);
  });

  it('Deposit successfully deposit the amount to the account', () => {
    const dto = { owner: 'clayman' };
    const amount = { amount: 500 };
    const account = service.create(dto);

    expect(account.balance).toBe(0);
    service.deposit(account.id, amount);
    expect(account.balance).toBe(500);
  });

  it.each([0, -5, 10.5])('Deposit rejects an amount of %p', (amount) => {
    const dto = { owner: 'clayman' };
    const account = service.create(dto);
    const amountDto = { amount: amount };
    expect(() => {
      service.deposit(account.id, amountDto);
    }).toThrow(BadRequestException);
  });

  it('Withdraw an account successfully', () => {
    const accountDto = { owner: 'clayman' };
    const depositDto = { amount: 500 };
    const withDrawDto = { amount: 200 };
    const account = service.create(accountDto);
    service.deposit(account.id, depositDto);
    expect(account.balance).toBe(500);
    service.withdraw(account.id, withDrawDto);
    expect(account.balance).toBe(300);
  });

  it('rejects a withdrawal larger than the balance and keeps the balance unchanged', () => {
    const accountDto = { owner: 'clayman' };
    const depositDto = { amount: 300 };
    const withDrawDto = { amount: 1000 };
    const account = service.create(accountDto);
    service.deposit(account.id, depositDto);
    expect(account.balance).toBe(300);

    expect(() => {
      service.withdraw(account.id, withDrawDto);
    }).toThrow(BadRequestException);
    expect(account.balance).toBe(300);
  });

  it('allows withdrawing the entire balance, leaving it at zero', () => {
    const accountDto = { owner: 'clayman' };
    const depositDto = { amount: 500 };
    const withDrawDto = { amount: 500 };
    const account = service.create(accountDto);
    service.deposit(account.id, depositDto);
    expect(account.balance).toBe(500);
    service.withdraw(account.id, withDrawDto);
    expect(account.balance).toBe(0);
  });
});

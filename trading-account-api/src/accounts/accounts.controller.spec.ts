import { AccountsController } from './accounts.controller';
import { Test } from '@nestjs/testing';
import { AccountsService } from './accounts.service';

describe('Account Controller', () => {
  let controller: AccountsController;
  const service = { findOne: jest.fn(), withdraw: jest.fn() };

  beforeEach(async () => {
    jest.resetAllMocks();

    const module = await Test.createTestingModule({
      providers: [{ provide: AccountsService, useValue: service }],
      controllers: [AccountsController],
    }).compile();

    controller = module.get(AccountsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('returns the account from the service', async () => {
    const account = { id: '1', balance: '10.0000' };
    service.findOne.mockResolvedValueOnce(account);

    await expect(controller.findOne('1')).resolves.toEqual(account);
    expect(service.findOne).toHaveBeenCalledWith('1');
  });

  it('passes the id and amount to the service', async () => {
    const account = { id: '1', balance: '20.0000' };
    service.withdraw.mockResolvedValueOnce(account);

    await expect(controller.withdraw('1', 80)).resolves.toEqual(account);
    expect(service.withdraw).toHaveBeenCalledWith('1', 80);
  });
});

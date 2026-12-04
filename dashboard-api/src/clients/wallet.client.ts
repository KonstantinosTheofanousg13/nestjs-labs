import { Injectable } from '@nestjs/common';
import { sleep } from '../common/sleep';

@Injectable()
export class WalletClient {
  async getBalance(userId: string, opts: { fail?: boolean } = {}) {
    console.log(`[wallet] start ${userId}`);
    await sleep(500);
    if (opts.fail) {
      console.log(`[wallet] fail ${userId}`);
      throw new Error(`[wallet] worker fail`);
    }
    console.log(`[wallet] end ${userId}`);
    return { userId, balance: 1000 };
  }
}

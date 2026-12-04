import { Injectable } from '@nestjs/common';
import { sleep } from '../common/sleep';

@Injectable()
export class ProfileClient {
  async get(userId: string, opts: { fail?: boolean } = {}) {
    console.log(`[profile] start ${userId}`);
    await sleep(300);
    if (opts.fail) {
      console.log(`[profile] fail ${userId}`);
      throw new Error(`[profile] worker fail`);
    }
    console.log(`[profile] end ${userId}`);
    return { userId, name: `Trader ${userId}` };
  }
}

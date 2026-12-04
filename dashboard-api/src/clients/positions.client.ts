import { Injectable } from '@nestjs/common';
import { sleep } from '../common/sleep';

@Injectable()
export class PositionsClient {
  async list(userId: string, opts: { fail?: boolean } = {}) {
    console.log(`[positions] start ${userId}`);
    await sleep(400);
    if (opts.fail) {
      console.log(`[positions] fail ${userId}`);
      throw new Error(`[positions] worker fail`);
    }
    console.log(`[positions] end ${userId}`);
    return [
      { symbol: 'EURUSD', side: 'BUY', volume: 1.5 },
      { symbol: 'GBPUSD', side: 'SELL', volume: 0.5 },
    ];
  }
}

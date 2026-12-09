import { Injectable } from '@nestjs/common';
import { sleep } from '../common/sleep';

@Injectable()
export class QuoteClient {
  async get(symbol: string, delayMs = 500) {
    console.log(`[quote] start ${symbol}`);
    await sleep(delayMs);
    console.log(`[quote] end ${symbol}`);
    return { symbol, bid: 1.0842, ask: 1.0844 };
  }
}

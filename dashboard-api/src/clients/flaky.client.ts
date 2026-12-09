import { Injectable } from '@nestjs/common';
import { sleep } from '../common/sleep';

@Injectable()
export class FlakyClient {
  async get(attempt: number, failTimes: number) {
    console.log(`[flaky] start ${attempt}`);
    await sleep(50);
    if (attempt <= failTimes) {
      console.log(`[flaky] fail ${attempt}`);
      throw new Error(`[flaky] failed ${attempt}`);
    }
    console.log(`[flaky] end ${attempt}`);
    return { ok: true, attempt };
  }
}

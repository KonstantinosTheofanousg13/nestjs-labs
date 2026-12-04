import { Injectable } from '@nestjs/common';
import { sleep } from '../common/sleep';

@Injectable()
export class AuditClient {
  async record(userId: string, opts: { fail?: boolean } = {}) {
    console.log(`[Audit] start ${userId}`);
    await sleep(200);
    if (opts.fail) {
      console.log(`[Audit] fail: ${userId}`);
      throw new Error(`[Audit] fail: ${userId}`);
    }
    console.log(`[Audit] end ${userId}`);
  }
}

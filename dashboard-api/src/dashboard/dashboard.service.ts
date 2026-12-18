import {
  BadGatewayException,
  GatewayTimeoutException,
  Injectable,
} from '@nestjs/common';
import { ProfileClient } from '../clients/profile.client';
import { WalletClient } from '../clients/wallet.client';
import { PositionsClient } from '../clients/positions.client';
import { AuditClient } from '../clients/audit.client';
import { QuoteClient } from '../clients/quote.client';
import { withTimeout } from '../common/timeout';
import { FlakyClient } from '../clients/flaky.client';
import { retry } from '../common/retry';
import { sleep } from '../common/sleep';

@Injectable()
export class DashboardService {
  constructor(
    private readonly profileClient: ProfileClient,
    private readonly walletClient: WalletClient,
    private readonly positionsClient: PositionsClient,
    private readonly auditClient: AuditClient,
    private readonly quoteClient: QuoteClient,
    private readonly flakyClient: FlakyClient,
  ) {}

  async getDashboard(userId: string) {
    const profile = await this.profileClient.get(userId);
    return { profile };
  }

  async sequential(userId: string) {
    const start = Date.now();
    const profile = await this.profileClient.get(userId);
    const balance = await this.walletClient.getBalance(userId);
    const positions = await this.positionsClient.list(userId);
    return { profile, balance, positions, tookMs: Date.now() - start };
  }

  async parallel(userId: string, fail?: string) {
    const start = Date.now();
    const [profile, balance, positions] = await Promise.all([
      this.profileClient.get(userId, { fail: fail === 'profile' }),
      this.walletClient.getBalance(userId, { fail: fail === 'wallet' }),
      this.positionsClient.list(userId, { fail: fail === 'positions' }),
    ]);
    return { profile, balance, positions, tookMs: Date.now() - start };
  }

  async partial(userId: string, fail?: string) {
    const start = Date.now();

    const [profileRes, balanceRes, positionsRes] = await Promise.allSettled([
      this.profileClient.get(userId, { fail: fail === 'profile' }),
      this.walletClient.getBalance(userId, { fail: fail === 'wallet' }),
      this.positionsClient.list(userId, { fail: fail === 'positions' }),
    ]);

    const profile = profileRes.status === 'fulfilled' ? profileRes.value : null;
    const balance = balanceRes.status === 'fulfilled' ? balanceRes.value : null;
    const positions =
      positionsRes.status === 'fulfilled' ? positionsRes.value : null;
    return { profile, balance, positions, tookMs: Date.now() - start };
  }

  async profile(userId: string, fail?: string) {
    try {
      return await this.profileClient.get(userId, { fail: fail === 'profile' });
    } catch {
      throw new BadGatewayException('profile service unavailable');
    }
  }

  async refresh(userId: string, fail?: string) {
    await this.auditClient.record(userId, { fail: fail === 'audit' });
    console.log('[refresh] responding');
    return { ok: true };
  }

  async quote(delayMs: number) {
    try {
      return await withTimeout(this.quoteClient.get('EURUSD', delayMs), 1000);
    } catch {
      throw new GatewayTimeoutException('quote service timed out');
    }
  }

  async flaky(failTimes: number) {
    try {
      return await retry((attempt) => this.flakyClient.get(attempt, failTimes));
    } catch {
      throw new BadGatewayException('flaky service failed after retries');
    }
  }

  block(ms: number) {
    console.log('[block] start');
    const start = Date.now();
    while (Date.now() - start < ms) {
      /* empty */
    }
    console.log('[block] end');
    return { blockedMs: Date.now() - start };
  }

  async sleepFor(ms: number) {
    console.log('[sleep] start');
    const start = Date.now();
    await sleep(ms);
    console.log('[sleep] end');
    return { sleptMs: Date.now() - start };
  }
}

import { Module } from '@nestjs/common';
import { ProfileClient } from './profile.client';
import { WalletClient } from './wallet.client';
import { PositionsClient } from './positions.client';
import { AuditClient } from './audit.client';
import { QuoteClient } from './quote.client';
import { FlakyClient } from './flaky.client';

const CLIENTS = [
  ProfileClient,
  WalletClient,
  PositionsClient,
  AuditClient,
  QuoteClient,
  FlakyClient,
];

@Module({
  providers: CLIENTS,
  exports: CLIENTS,
})
export class ClientsModule {}

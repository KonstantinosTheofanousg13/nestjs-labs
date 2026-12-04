import { Module } from '@nestjs/common';
import { ProfileClient } from './profile.client';
import { WalletClient } from './wallet.client';
import { PositionsClient } from './positions.client';
import { AuditClient } from './audit.client';

@Module({
  providers: [ProfileClient, WalletClient, PositionsClient, AuditClient],
  exports: [ProfileClient, WalletClient, PositionsClient, AuditClient],
})
export class ClientsModule {}

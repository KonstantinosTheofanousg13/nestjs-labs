import { Module } from '@nestjs/common';
import { ProfileClient } from './profile.client';
import { WalletClient } from './wallet.client';
import { PositionsClient } from './positions.client';

@Module({
  providers: [ProfileClient, WalletClient, PositionsClient],
  exports: [ProfileClient, WalletClient, PositionsClient],
})
export class ClientsModule {}

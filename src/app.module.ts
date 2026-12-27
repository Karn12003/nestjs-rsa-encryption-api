
import { Module } from '@nestjs/common';
import { SharedModule } from './shared/shared.module';
import { CryptoModule } from './crypto/crypto.module';

@Module({
  imports: [SharedModule, CryptoModule],
  controllers: [],
  providers: [],
})
export class AppModule {}

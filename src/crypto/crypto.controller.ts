
import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { CryptoService } from './crypto.service';
import { EncryptDto } from './dto/encrypt.dto';
import { DecryptDto } from './dto/decrypt.dto';

@ApiTags('RSA Encryption')
@Controller()
export class CryptoController {
  constructor(private readonly cryptoService: CryptoService) {}

  @Post('get-encrypt-data')
  @HttpCode(200)
  @ApiOperation({ summary: 'Encrypt payload' })
  @ApiBody({ type: EncryptDto })
  encrypt(@Body() body: EncryptDto) {
    return this.cryptoService.encrypt(body.payload);
  }

  @Post('get-decrypt-data')
  @HttpCode(200)
  @ApiOperation({ summary: 'Decrypt payload' })
  @ApiBody({ type: DecryptDto })
  decrypt(@Body() body: DecryptDto) {
    return this.cryptoService.decrypt(body.data1, body.data2);
  }
}

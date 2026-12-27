
import { Injectable } from '@nestjs/common';
import {
  randomBytes,
  publicEncrypt,
  privateDecrypt,
  createCipheriv,
  createDecipheriv,
  constants,
} from 'crypto';
import { readFileSync } from 'fs';
import { join } from 'path';

@Injectable()
export class CryptoService {
  private readonly publicKey = readFileSync(
    join(process.cwd(), 'keys/public.pem'),
    'utf8',
  );

  private readonly privateKey = readFileSync(
    join(process.cwd(), 'keys/private.pem'),
    'utf8',
  );

  encrypt(payload: string) {
    try {
      const aesKey = randomBytes(32);
      const iv = randomBytes(12);

      const cipher = createCipheriv('aes-256-gcm', aesKey, iv);
      const encrypted = Buffer.concat([
        cipher.update(payload, 'utf8'),
        cipher.final(),
      ]);

      const authTag = cipher.getAuthTag();

      const encryptedKey = publicEncrypt(
        {
          key: this.publicKey,
          padding: constants.RSA_PKCS1_OAEP_PADDING,
          oaepHash: 'sha256',
        },
        aesKey,
      );

      return {
        successful: true,
        error_code: '',
        data: {
          data1: encryptedKey.toString('base64'),
          data2: Buffer.concat([iv, authTag, encrypted]).toString('base64'),
        },
      };
    } catch {
      return {
        successful: false,
        error_code: 'ENCRYPT_ERROR',
        data: null,
      };
    }
  }

  decrypt(data1: string, data2: string) {
    try {
      const encryptedKey = Buffer.from(data1, 'base64');
      const encryptedData = Buffer.from(data2, 'base64');

      if (encryptedData.length < 28) {
        throw new Error('Invalid encrypted data');
      }

      const aesKey = privateDecrypt(
        {
          key: this.privateKey,
          padding: constants.RSA_PKCS1_OAEP_PADDING,
          oaepHash: 'sha256',
        },
        encryptedKey,
      );

      const iv = encryptedData.subarray(0, 12);
      const authTag = encryptedData.subarray(12, 28);
      const ciphertext = encryptedData.subarray(28);

      const decipher = createDecipheriv('aes-256-gcm', aesKey, iv);
      decipher.setAuthTag(authTag);

      const decrypted = Buffer.concat([
        decipher.update(ciphertext),
        decipher.final(),
      ]);

      return {
        successful: true,
        error_code: '',
        data: {
          payload: decrypted.toString('utf8'),
        },
      };
    } catch {
      return {
        successful: false,
        error_code: 'DECRYPT_ERROR',
        data: null,
      };
    }
  }
}

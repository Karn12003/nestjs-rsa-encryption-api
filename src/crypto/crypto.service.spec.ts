
import { Test, TestingModule } from '@nestjs/testing';
import { CryptoService } from './crypto.service';

describe('CryptoService', () => {
  let service: CryptoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CryptoService],
    }).compile();

    service = module.get<CryptoService>(CryptoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should encrypt payload successfully', () => {
    const result = service.encrypt('Hello RSA');

    expect(result.successful).toBe(true);
    expect(result.error_code).toBe('');
    expect(result.data).not.toBeNull();
    expect(result.data?.data1).toBeDefined();
    expect(result.data?.data2).toBeDefined();
  });

  it('should decrypt encrypted payload successfully', () => {
    const payload = 'Hello RSA';

    const encrypted = service.encrypt(payload);

    expect(encrypted.successful).toBe(true);

    if (!encrypted.data) {
      throw new Error('Encryption failed');
    }

    const decrypted = service.decrypt(
      encrypted.data.data1,
      encrypted.data.data2,
    );

    expect(decrypted.successful).toBe(true);
    expect(decrypted.data?.payload).toBe(payload);
  });

  it('should return error when decrypting invalid data', () => {
    const result = service.decrypt('invalid-data1', 'invalid-data2');

    expect(result.successful).toBe(false);
    expect(result.error_code).toBe('DECRYPT_ERROR');
    expect(result.data).toBeNull();
  });
});

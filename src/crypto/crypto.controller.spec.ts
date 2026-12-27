
import { CryptoController } from './crypto.controller';
import { CryptoService } from './crypto.service';

describe('CryptoController', () => {
  let controller: CryptoController;

  const mockCryptoService = {
    encrypt: jest.fn(),
    decrypt: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();

    controller = new CryptoController(
      mockCryptoService as unknown as CryptoService,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should encrypt payload', () => {
    mockCryptoService.encrypt.mockReturnValue({
      successful: true,
      error_code: '',
      data: {
        data1: 'encrypted-key',
        data2: 'encrypted-data',
      },
    });

    const result = controller.encrypt({
      payload: 'Hello RSA',
    });

    expect(mockCryptoService.encrypt).toHaveBeenCalledWith('Hello RSA');
    expect(result).toEqual({
      successful: true,
      error_code: '',
      data: {
        data1: 'encrypted-key',
        data2: 'encrypted-data',
      },
    });
  });

  it('should decrypt payload', () => {
    mockCryptoService.decrypt.mockReturnValue({
      successful: true,
      error_code: '',
      data: {
        payload: 'Hello RSA',
      },
    });

    const result = controller.decrypt({
      data1: 'encrypted-key',
      data2: 'encrypted-data',
    });

    expect(mockCryptoService.decrypt).toHaveBeenCalledWith(
      'encrypted-key',
      'encrypted-data',
    );

    expect(result).toEqual({
      successful: true,
      error_code: '',
      data: {
        payload: 'Hello RSA',
      },
    });
  });
});

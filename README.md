# NestJS RSA Encryption API

A NestJS REST API for encrypting and decrypting payloads using hybrid encryption (RSA + AES).

## Tech Stack

- NestJS 11.x
- Node.js 24+
- TypeScript 6.x
- RSA-OAEP with SHA-256
- AES-256-GCM
- Node.js built-in `crypto` module
- Swagger (`@nestjs/swagger`)
- Jest for unit testing
- ESLint + Prettier

## Features

- Encrypt payloads (0–2000 characters).
- Decrypt encrypted payloads.
- Hybrid encryption for handling large content securely.
- RSA public/private key encryption.
- AES-256-GCM authenticated encryption.
- Swagger API documentation.
- Unit tests for encryption, decryption, and controllers.

## Prerequisites

- Node.js >= 24
- npm >= 11

## Installation

Clone the repository and install dependencies:

```bash
npm install
```

## RSA Key Configuration

The application requires an RSA public key and private key.

1. Generate an RSA key pair using an RSA key generator, for example:

   https://cryptotools.net/rsagen

2. Create a `keys` directory in the project root:

```text
keys/
├── public.pem
└── private.pem
```

3. Copy the generated public key into `keys/public.pem`.
4. Copy the generated private key into `keys/private.pem`.

**Security note:**
- Keep the private key confidential.
- Never commit `keys/private.pem` to Git.
- Use secure key management and environment-specific secrets in production.

Make sure `.gitignore` contains:

```gitignore
keys/private.pem
.env
dist/
coverage/
```

## Running the Application

Start the development server:

```bash
npm run start:dev
```

The API is available at:

```text
http://localhost:3000
```

Swagger documentation:

```text
http://localhost:3000/api-docs
```

## API Documentation

### 1. Encrypt Payload

**Endpoint**

```http
POST /get-encrypt-data
```

**Request Body**

```json
{
  "payload": "Hello RSA"
}
```

| Field | Type | Required | Description |
|---|---|---|---|
| payload | string | Yes | Text to encrypt (0–2000 characters) |

**Successful Response**

```json
{
  "successful": true,
  "error_code": "",
  "data": {
    "data1": "encrypted-aes-key",
    "data2": "encrypted-payload"
  }
}
```

### 2. Decrypt Payload

**Endpoint**

```http
POST /get-decrypt-data
```

**Request Body**

```json
{
  "data1": "encrypted-aes-key",
  "data2": "encrypted-payload"
}
```

| Field | Type | Required | Description |
|---|---|---|---|
| data1 | string | Yes | RSA-encrypted AES key |
| data2 | string | Yes | Base64-encoded encrypted payload |

**Successful Response**

```json
{
  "successful": true,
  "error_code": "",
  "data": {
    "payload": "Hello RSA"
  }
}
```

**Error Response**

```json
{
  "successful": false,
  "error_code": "DECRYPT_ERROR",
  "data": null
}
```

## Encryption Design

This project uses hybrid encryption to securely encrypt large payloads.

### Encryption Process

1. Generate a random 256-bit AES key.
2. Generate a random 12-byte Initialization Vector (IV).
3. Encrypt the payload using AES-256-GCM.
4. Encrypt the AES key using the RSA public key with OAEP padding and SHA-256.
5. Encode the encrypted values using Base64.

### Data Structure

| Response Field | Description |
|---|---|
| data1 | RSA-encrypted AES key |
| data2 | Base64-encoded IV + authentication tag + ciphertext |

### Decryption Process

1. Decode `data1` and `data2` from Base64.
2. Decrypt the AES key using the RSA private key.
3. Extract the IV, authentication tag, and ciphertext from `data2`.
4. Decrypt the payload using AES-256-GCM.
5. Return the original payload.

### Why Hybrid Encryption?

RSA is suitable for encrypting small amounts of data, such as AES keys, but is not suitable for directly encrypting large payloads.

AES-256-GCM provides efficient encryption and data integrity verification, while RSA-OAEP securely protects the AES key.

This combination provides both security and performance.

## Testing

Run all unit tests:

```bash
npm test -- --runInBand
```

Run tests with coverage:

```bash
npm run test:cov
```

Run a specific test:

```bash
npx jest crypto/crypto.service.spec.ts --runInBand
```

## Code Quality

Build the application:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

Format source code:

```bash
npm run format
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run start` | Start the application |
| `npm run start:dev` | Start in watch mode |
| `npm run start:debug` | Start with debugger |
| `npm run build` | Compile the application |
| `npm run start:prod` | Run the compiled application |
| `npm test` | Run unit tests |
| `npm run test:cov` | Run tests with coverage |
| `npm run lint` | Run ESLint |
| `npm run format` | Format source code |

## Security Considerations

- Never expose or commit the RSA private key.
- Use a secure key management solution in production.
- Use HTTPS to protect data in transit.
- Validate incoming request payloads.
- Do not log sensitive plaintext or private key material.

## License

MIT
# ApertureID v3.0

> **Enterprise-Grade Event-Driven SCIM 2.0 Identity Provisioning Gateway**  
> Built with zero-trust envelope encryption, tamper-evident Merkle audit chains, distributed BullMQ queues, and automated RFC 7643/7644 lifecycle provisioning.

[![Node.js Version](https://img.shields.io/badge/node.js-v20%2B-green.svg)](https://nodejs.org/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Tests](https://img.shields.io/badge/tests-98%2F98%20passed-brightgreen.svg)]()
[![SCIM](https://img.shields.io/badge/SCIM-2.0%20(RFC%207643%2F7644)-orange.svg)](https://datatracker.ietf.org/doc/html/rfc7644)
[![Security](https://img.shields.io/badge/crypto-AES--256--GCM%20Envelope-blueviolet.svg)]()

---

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Core Capabilities](#core-capabilities)
- [Tech Stack](#tech-stack)
- [Quick Start with Docker](#quick-start-with-docker)
- [Local Development](#local-development)
- [Testing & Quality Assurance](#testing--quality-assurance)
- [API Reference](#api-reference)
- [Security & Compliance](#security--compliance)
- [Directory Structure](#directory-structure)

---

## Overview

**ApertureID** is an enterprise identity orchestration gateway designed to bridge upstream Human Resource Information Systems (HRIS like Workday, BambooHR, Rippling) with downstream identity providers and enterprise SaaS targets (Microsoft Entra ID, Okta, Google Workspace, AWS IAM Identity Center).

ApertureID eliminates common identity synchronization failure modes:
1. **Zero Data Corruption**: Byte-exact raw payload capture ensures tamper-proof HMAC-SHA256 signature verification.
2. **Exactly-Once Delivery**: Two-tier atomic CTE idempotency locks (`(xmax = 0)` insert detection) prevent duplicate side-effects.
3. **High Availability & Fault Isolation**: Redis Lua sliding-window circuit breakers stop cascading failures when downstream SCIM endpoints degrade.
4. **Zero-Trust Data Protection**: AES-256-GCM envelope encryption with HashiCorp Vault transit secrets and memory zeroing (`plaintextDek.fill(0)`).
5. **Regulatory Integrity**: Append-only SHA-256 Merkle audit hash chain across monthly partitioned tables with GDPR Article 17 cryptographic erasure.

---

## Architecture

```
                          ┌──────────────────────────────────────┐
                          │     Upstream HRIS (Workday, etc.)    │
                          └──────────────────┬───────────────────┘
                                             │ POST /api/v1/webhooks/hris
                                             ▼
                          ┌──────────────────────────────────────┐
                          │   Raw Byte Buffer & HMAC Validator   │◄── Stale-While-Revalidate
                          │      (crypto.timingSafeEqual)        │    Key Cache (Vault)
                          └──────────────────┬───────────────────┘
                                             │
                                             ▼
                          ┌──────────────────────────────────────┐
                          │  Ajv Schema Guard & Idempotency Gate │
                          │     (PostgreSQL Atomic CTE Lock)     │
                          └──────────────────┬───────────────────┘
                                             │
                        ┌────────────────────┴────────────────────┐
                        ▼                                         ▼
            [COMPLETED: Replay Cache]                    [NEW: Enqueue BullMQ]
                        │                                         │
                        │                                         ▼
                        │                        ┌─────────────────────────────────┐
                        │                        │     Distributed Redis Queue     │
                        │                        │    (apertureid:target:entra)    │
                        │                        └────────────────┬────────────────┘
                        │                                         │
                        │                                         ▼
                        │                        ┌─────────────────────────────────┐
                        │                        │      Worker Identity Pipeline   │
                        │                        │   - NFKD Unicode Normalization  │
                        │                        │   - E.164 Phone Normalization   │
                        │                        │   - RFC 5322 Email Dedup        │
                        │                        └────────────────┬────────────────┘
                        │                                         │
                        │                                         ▼
                        │                        ┌─────────────────────────────────┐
                        │                        │   Sliding Window Circuit Breaker│
                        │                        │     (Redis Lua Atomic Script)   │
                        │                        └────────────────┬────────────────┘
                        │                                         │
                        │                                         ▼
                        │                        ┌─────────────────────────────────┐
                        │                        │        SCIM 2.0 Adapter         │
                        │                        │   - Search-Before-Create (SBC)  │
                        │                        │   - RFC 7644 Delta PATCH ops    │
                        │                        │   - Auto OAuth2 Token Manager   │
                        │                        └────────┬───────────────┬────────┘
                        │                                 │               │
                        │                   Success       ▼               ▼ Failure
                        │            ┌──────────────────────┐   ┌───────────────────┐
                        │            │ AES-256-GCM Envelope │   │ Encrypted DLQ &   │
                        │            │ Snapshot + Audit Log │   │ Retry Replay      │
                        │            └──────────────────────┘   └───────────────────┘
                        ▼                                                 ▼
             HTTP 200 (Cached Result)                         HTTP 202 (Accepted)
```

---

## Core Capabilities

### 1. Ingress & Idempotency Gate
- **Byte-Exact Raw Body Preservation**: Extracts bytes directly from socket buffers prior to JSON parsing, preventing whitespace/formatting discrepancies from invalidating signatures.
- **Timing-Safe HMAC Verification**: Constant-time comparison (`crypto.timingSafeEqual`) protects against timing side-channel attacks.
- **Atomic Two-Tier Idempotency**: Single-statement PostgreSQL CTE upsert (`INSERT ... ON CONFLICT DO UPDATE`) detects insertion status via `(xmax = 0)` without check-then-act race conditions.
- **Lease Expiration Recovery**: Automatically reclaims stale locks held by crashed workers while maintaining terminal `COMPLETED` records permanently.

### 2. Distributed Queues & Normalization
- **BullMQ Queue Management**: Dedicated queue instances per target system with configurable concurrency and backoff retries.
- **NFKD Unicode Canonicalization**: Strips confusable lookalike characters and homoglyphs.
- **E.164 International Phone Formatting**: Parses and formats telephone numbers using `google-libphonenumber`.
- **RFC 5322 Email Normalization**: Trims, lowercases, and guarantees collision-free canonical addressing.

### 3. Outbound SCIM 2.0 Protocol Engine
- **Atomic Sliding Window Circuit Breaker**: Custom Lua script executing `ZREMRANGEBYSCORE`, `ZADD`, and `ZCARD` within Redis to prevent thundering herds on downstream SCIM failures.
- **OAuth 2.0 Token Manager**: Automatically fetches client credentials from Vault, manages tokens, and initiates non-blocking Stale-While-Revalidate token renewals.
- **Resilient HTTP Client**: Axios interceptor handles transparent single-time 401 token refresh retries and respects RFC 7231 `Retry-After` backoff headers on 429 rate limits.
- **Search-Before-Create (SBC)**: Queries SCIM endpoints prior to provisioning to prevent duplicate account creation, throwing `AmbiguousMatchError` for manual DLQ review if multiple accounts match.
- **RFC 7644 Minimal Delta PATCH**: Computes precise attribute differences (`name.givenName`, `name.familyName`, Enterprise User extension) to send minimal payload updates.

### 4. Zero-Trust Cryptography & Compliance
- **AES-256-GCM Envelope Encryption**: Generates per-record Data Encryption Keys (DEKs) wrapped by Vault transit Key Encryption Keys (`apertureid-dek`).
- **Memory Zeroing**: Explicitly scrubs cryptographic keys from memory via `plaintextDek.fill(0)` inside `finally` blocks.
- **Tamper-Evident Merkle Audit Chain**: Every transaction computes `SHA-256(canonical(fields) + previous_hash)`. Monthly table partitions are cryptographically sealed at boundary closures.
- **GDPR Article 17 Cryptographic Erasure**: The `WORKER_PURGE` event permanently destroys the employee's Vault DEK, rendering past snapshots mathematically unrecoverable, erases DLQ entries, and tokenizes PII in audit trails.

---

## Tech Stack

| Component | Technology | Rationale |
|---|---|---|
| **Runtime** | Node.js 20 LTS | Non-blocking async event loop for high-throughput I/O |
| **Web Service** | Express.js 4 + Helmet | Minimalist, un-opinionated HTTP layer with secure headers |
| **Validation** | Ajv v8 | Compiled JSON schema validator for millisecond-level payload checks |
| **Database** | PostgreSQL 16 | Relational consistency, Row-Level Security (RLS), and partitioned tables |
| **Queue Engine** | BullMQ + Redis 7.2 | High-throughput distributed jobs with atomic Lua scripting |
| **Secrets Engine** | HashiCorp Vault | Centralized cryptographic transit keys and credential management |
| **Cryptography** | Node.js Native `crypto` | Hardware-accelerated AES-256-GCM and SHA-256 without 3rd party bloat |
| **Test Suite** | Jest 29 (ESM VM Modules) | Comprehensive isolated testing across unit and integration suites |

---

## Quick Start with Docker

The fastest way to run ApertureID along with PostgreSQL 16, Redis 7.2, and HashiCorp Vault is via Docker Compose:

```bash
# 1. Clone repository
git clone https://github.com/Shashank-VK/apertureID.git
cd apertureID

# 2. Prepare environment file
cp .env.template .env

# 3. Spin up all infrastructure and the service
docker-compose up --build
```

Verify service health:
```bash
curl -s http://localhost:3000/health | jq .
```
Response:
```json
{
  "status": "ok",
  "service": "apertureid",
  "timestamp": "2026-09-23T02:00:00.000Z"
}
```

---

## Local Development

### Prerequisites
- Node.js >= 20.x
- PostgreSQL 16
- Redis 7.x
- HashiCorp Vault (or local dev server)

### Installation
```bash
# Install dependencies
npm install

# Copy environment configuration
cp .env.template .env

# Run database schema migrations
psql -U apertureid -d apertureid -f db/migrations/001_initial_schema.sql
psql -U apertureid -d apertureid -f db/migrations/002_vault_setup.sql

# Start development server with hot-reload
npm run dev
```

---

## Testing & Quality Assurance

ApertureID adheres to strict Test-Driven Development (TDD) principles:

```bash
# Run all tests (unit + integration)
npm test

# Run unit tests only
npm run test:unit

# Run GDPR Article 17 integration tests
npm run test:integration

# Run ESLint validation
npm run lint

# Run audit chain verification CLI
node scripts/verify-chain.js --tenant 00000000-0000-0000-0000-000000000001 --target entra-id
```

### Test Suite Summary
```text
PASS tests/integration/purge.test.js
PASS tests/unit/idempotency.test.js
PASS tests/unit/tokenManager.test.js
PASS tests/unit/dlq.test.js
PASS tests/unit/httpClient.test.js
PASS tests/unit/pool.test.js
PASS tests/unit/envelope.test.js
PASS tests/unit/normalizers.test.js
PASS tests/unit/scimAdapter.test.js
PASS tests/unit/circuitBreaker.test.js
PASS tests/unit/keyCache.test.js
PASS tests/unit/patchBuilder.test.js
PASS tests/unit/hmacValidator.test.js
PASS tests/unit/auditChain.test.js
PASS tests/unit/userSearch.test.js

Test Suites: 15 passed, 15 total
Tests:       98 passed, 98 total
Snapshots:   0 total
Time:        24.053 s
```

---

## API Reference

### 1. Ingress Webhook
`POST /api/v1/webhooks/hris`

Accepts HRIS lifecycle event payloads.

#### Required Headers
- `X-HRIS-Signature`: HMAC-SHA256 hex digest of the raw request body.
- `X-HRIS-Key-Id`: Key identifier registered in Vault transit keys.
- `X-HRIS-Timestamp`: Unix timestamp (seconds) or ISO-8601 string.
- `Idempotency-Key`: Unique client transaction identifier (e.g. UUIDv4).

#### Request Body
```json
{
  "eventId": "evt_987654321",
  "eventType": "WORKER_JOINER",
  "timestamp": "2026-09-23T02:00:00.000Z",
  "workerData": {
    "externalHrId": "EMP-8021",
    "firstName": "Grace",
    "lastName": "Hopper",
    "email": "grace.hopper@example.com",
    "phone": "+1-555-0199",
    "department": "Engineering",
    "title": "Distinguished Systems Architect",
    "costCenter": "CC-ENG-01"
  }
}
```

#### Status Codes
- `202 Accepted`: New request accepted and enqueued for worker execution.
- `200 OK`: Replay request returning cached response.
- `401 Unauthorized`: Invalid HMAC signature or timestamp freshness expired.
- `409 Conflict`: Request with this idempotency key is currently `IN_FLIGHT`.
- `422 Unprocessable Entity`: Schema validation error or payload hash mismatch.

---

### 2. Cache Invalidation
`POST /api/v1/targets/:targetId/invalidate-cache`

Invalidates cached SCIM `/ServiceProviderConfig` for a target system.

---

### 3. Dead Letter Queue Replay
`POST /api/v1/dlq/:dlqId/replay`

Re-enqueues an unrecoverable failure for retry after downstream resolution.

---

## Security & Compliance

### PostgreSQL Row-Level Security (RLS)
Every transaction executed via `withTenantContext(tenantId, fn)` sets a transaction-scoped configuration:
```sql
SET LOCAL app.current_tenant_id = 'tenant-uuid';
```
PostgreSQL RLS policies unconditionally restrict `SELECT`, `INSERT`, `UPDATE`, and `DELETE` operations across all tenant-segregated tables.

### Least-Privilege App Role
The database user operates under hardened least-privilege permissions:
```sql
REVOKE DELETE, TRUNCATE ON audit_logs FROM apertureid_app;
```

---

## Directory Structure

```text
apertureID/
├── db/
│   └── migrations/
│       ├── 001_initial_schema.sql      # Tables, partitions, and RLS policies
│       └── 002_vault_setup.sql         # Vault secrets & DB least privilege
├── scripts/
│   └── verify-chain.js                 # Merkle chain CLI verification tool
├── src/
│   ├── audit/
│   │   └── chain.js                    # SHA-256 Merkle audit hash chain
│   ├── circuit-breakers/
│   │   └── slidingWindow.js            # Redis Lua sliding window circuit breaker
│   ├── config/
│   │   ├── index.js                    # Environment configuration loader
│   │   └── schemas.js                  # Pre-compiled Ajv JSON schemas
│   ├── crypto/
│   │   ├── envelope.js                 # AES-256-GCM envelope encryption & zeroing
│   │   └── redisKeyring.js             # Ephemeral DEK cache
│   ├── db/
│   │   └── pool.js                     # pg-pool connection pool with RLS
│   ├── dlq/
│   │   └── manager.js                  # Encrypted Dead Letter Queue manager
│   ├── idempotency/
│   │   └── gatekeeper.js               # Atomic CTE two-tier idempotency gate
│   ├── ingress/
│   │   ├── controller.js               # Webhook ingress route handler
│   │   ├── hmacValidator.js            # Constant-time HMAC-SHA256 validator
│   │   └── keyCache.js                 # Stale-While-Revalidate signing key cache
│   ├── middleware/
│   │   └── rawBody.js                  # Exact byte buffer capture middleware
│   ├── normalizers/
│   │   ├── email.js                    # RFC 5322 lowercase deduplication
│   │   ├── payload.js                  # Top-level normalization pipeline
│   │   ├── phone.js                    # E.164 phone normalization
│   │   └── unicode.js                  # NFKD Unicode canonicalization
│   ├── queues/
│   │   ├── manager.js                  # BullMQ queue management
│   │   └── scheduler.js                # Queue scheduler
│   ├── redis/
│   │   └── client.js                   # ioredis client singleton
│   ├── scim/
│   │   ├── adapter.js                  # Main SCIM 2.0 lifecycle protocol adapter
│   │   ├── httpClient.js               # Axios client with 401 retry & 429 backoff
│   │   ├── patchBuilder.js             # RFC 7644 delta PATCH & create generator
│   │   ├── serviceProviderConfig.js    # SCIM capability discovery & caching
│   │   ├── tokenManager.js             # OAuth2 token manager with Vault SWR
│   │   └── userSearch.js               # Search-Before-Create (SBC)
│   ├── workers/
│   │   ├── factory.js                  # BullMQ worker factory & pipeline
│   │   ├── identityLoader.js           # 23505 race-safe identity loader
│   │   └── purgeWorker.js              # GDPR Article 17 purge pipeline
│   └── index.js                        # Express server entry point
├── tests/
│   ├── integration/
│   │   └── purge.test.js               # GDPR purge integration test
│   └── unit/                           # 14 unit test suites (97 tests)
├── .env.template                       # Template environment configuration
├── .gitignore                          # Clean repository ignore list
├── docker-compose.yml                  # Full stack multi-container definition
├── Dockerfile                          # Production Alpine container definition
├── eslint.config.js                    # ESLint flat configuration
└── package.json                        # Project metadata and dependencies
```

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

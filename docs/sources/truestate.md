# True State: Identity Entitlement & Access Drift Reconciliation Engine

[![CI Pipeline](https://github.com/Shashank-VK/truestate/actions/workflows/ci.yml/badge.svg)](https://github.com/Shashank-VK/truestate/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)](https://www.typescriptlang.org/)
[![Node](https://img.shields.io/badge/Node.js-%E2%89%A520-green.svg)](https://nodejs.org/)

**True State** is an enterprise-grade identity governance, state reconciliation, and blast-radius-controlled remediation platform. Designed for multi-tenant hybrid cloud architectures, True State operates as the automated safety net alongside real-time provisioning gateways (such as SCIMBridge).

While event-driven gateways handle day-to-day Joiner-Mover-Leaver (JML) webhooks as they occur, True State executes scheduled and on-demand state audits:
- Streams downstream target account catalogs using **memory-bounded cursor pagination** directly into ephemeral unlogged PostgreSQL staging tables.
- Executes set-theoretic relational difference analysis against the authoritative HR baseline.
- Categorizes accounts into **Orphaned Leavers**, **Shadow IT**, **Deactivated Active Workers**, and **Attribute Drift**.
- Halts mass accidental deprovisioning via a **Dynamic Hybrid Anomaly Circuit Breaker** ($\max(\text{MinFloor}, \min(\text{MaxCeiling}, N \times \text{Rate}))$).
- Unlocks tripped runs via a **Dual-Custody Approval Gate** requiring two distinct authenticated human actors.
- Dispatches rate-limited **3-tier deprovisioning** (SCIM suspension, session invalidation, token revocation).
- Computes SHA-256 Merkle root digests anchored to **AWS S3 Object Lock (Compliance Mode WORM)** for immutable, tamper-evident regulatory proof.

---

## Architecture Overview

```
+───────────────────────────────────────────────────────────────────────────────────+
|                           AUTHORITATIVE IDENTITY SOURCE                           |
|               Enterprise Master HR Store (PostgreSQL / Workday / SAP)             |
+───────────────────────────────────────────────────────────────────────────────────+
                                          │
                                          │ Authoritative Baseline Sync
                                          ▼
+───────────────────────────────────────────────────────────────────────────────────+
|                               TRUE STATE CORE ENGINE                              |
|                                                                                   |
|  [Ingestion & Authentication Plane]                                               |
|    ├── Scoped `TenantContextRunner` Client Factory (Fail-Closed RLS Enforcement)  |
|    ├── Baseline Freshness & Headcount Delta Watermark Guard                       |
|    ├── Single-Flight OAuth 2.0 Mutex Manager (Redis NX Barrier + Pub/Sub Broadcast)|
|    ├── Memory-Bounded Async Stream Generator (Cursor Pagination, Page = 500)      |
|    └── Binary Bulk Streamer to Ephemeral Unlogged `staging_snapshot_{run_id}`     |
|                                                                                   |
|  [Verification & Analysis Plane]                                                  |
|    ├── Extraction Completeness Barrier (Terminal Cursor Exhaustion Assertion)     |
|    ├── Relational Set-Difference SQL Engine (Primary: ID, Secondary: Email)       |
|    ├── ReDoS-Proof Exclusion Masking (RE2 Linear Matching, 5ms Timeout Budget)    |
|    └── SCIMBridge Anti-Collision Guard (15-Minute Cooldown Filter)                |
|                                                                                   |
|  [Governance & Safety Plane]                                                      |
|    ├── Dynamic Hybrid Circuit Breaker (MinFloor / MaxCeiling Formula)             |
|    ├── PII-Scrubbed Alert Dispatcher (Summary Counts only to Slack/PagerDuty)     |
|    └── Dual-Custody Approval Gate (Two-Distinct-Human Cryptographic Authorization)|
|                                                                                   |
|  [Blast-Radius Remediation Plane]                                                 |
|    ├── Token-Bucket Rate Limiter (20 req/sec sustained throughput)                |
|    ├── Multi-Tier Revocation Dispatcher (SCIM Patch -> Session Kill -> Token Drop)|
|    └── Tamper-Evident Ledger with AWS S3 Object Lock (WORM External Anchor)       |
+───────────────────────────────────────────────────────────────────────────────────+
       │                                                             │
       │ Multi-Tier Revocation Directives                            │ Binary Ingestion Stream
       ▼                                                             ▼
+───────────────────────────────+             +─────────────────────────────────────+
|   TARGET APPLICATIONS / IdPs  |             |          PERSISTENCE STORE          |
|  (Salesforce, AWS, Okta, Jira)|             |  [PostgreSQL 16 Multi-Tenant RLS]   |
|  • GET   /Users?cursor=...    |             |  • `hr_employees` (Authoritative)   |
|  • PATCH /Users/{id}          |             |  • `staging_snapshot_{run_id}`      |
|  • POST  /revokeSignInSessions|             |    (Unlogged, Per-Run Ephemeral)    |
|  • DELETE /tokens             |             |  • `access_drift_findings`          |
+───────────────────────────────+             |  • `reconciliation_audit_ledger`    |
                                              +─────────────────────────────────────+
                                                             │
                                                             │ Root Merkle Digest Anchor
                                                             ▼
                                              +─────────────────────────────────────+
                                              |       EXTERNAL WORM STORAGE         |
                                              |   AWS S3 Object Lock (Compliance)   |
                                              |   • Immutable 7-Year Retention      |
                                              +─────────────────────────────────────+
```

---

## Quick Start & Installation

### Prerequisites
- **Node.js**: v20.0.0 or higher
- **npm**: v9.0.0 or higher
- Optional: **Docker** & **Docker Compose** (for PostgreSQL 16 and Redis 7.2)

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/Shashank-VK/truestate.git
cd truestate
npm install
```

### 2. Verify System & Run Tests
```bash
# Run strict type checking
npm run typecheck

# Run the full unit and integration test suite (23 tests across 10 test suites)
npm test

# Build production bundle
npm run build
```

---

## How to Use True State

### Option A: Using as a TypeScript / Node.js Library

```typescript
import { TrueStateEngine } from 'truestate';
import { TargetClient } from 'truestate/auth';

// 1. Initialize True State Engine
const engine = new TrueStateEngine();

// 2. Define Reconciliation Target Configuration
const target = {
  targetId: 'target-salesforce-prod',
  tenantId: 'tenant-acme-corp',
  targetSystem: 'SALESFORCE',
  apiBaseUrl: 'https://acme.my.salesforce.com',
  vaultSecretArn: 'arn:aws:secretsmanager:us-east-1:123456789012:secret:sf-oauth',
  minFloor: 3,         // Minimum threshold floor (avoids false alarms for small orgs)
  maxCeiling: 300,     // Maximum threshold ceiling (caps blast radius for large orgs)
  driftRate: 0.05,     // 5% baseline turnover tolerance
  autoRemediate: true, // Automatically revoke orphaned leavers if within threshold
  createdAt: new Date(),
};

// 3. Define Authoritative HR Baseline
const hrBaseline = [
  {
    tenantId: 'tenant-acme-corp',
    employeeId: 'EMP_101',
    workEmail: 'alice.smith@acme.com',
    fullName: 'Alice Smith',
    employmentStatus: 'TERMINATED', // Terminated in HR, but active downstream -> Orphaned Leaver!
    updatedAt: new Date(),
  },
  {
    tenantId: 'tenant-acme-corp',
    employeeId: 'EMP_102',
    workEmail: 'bob.jones@acme.com',
    fullName: 'Bob Jones',
    employmentStatus: 'ACTIVE',
    updatedAt: new Date(),
  },
];

// 4. Target Client & User Pagination Fetcher
const targetClient = new TargetClient({
  targetId: target.targetId,
  baseUrl: target.apiBaseUrl,
});

const pageFetcher = async (cursor?: string | null) => {
  // Paginates downstream SaaS/directory API (cursor=null is terminal)
  return {
    resources: [
      { id: 'sf_user_1', employeeNumber: 'EMP_101', userName: 'alice.smith@acme.com', active: true },
      { id: 'sf_user_2', employeeNumber: 'EMP_102', userName: 'bob.jones@acme.com', active: true },
    ],
    nextCursor: null,
  };
};

// 5. Execute Full Reconciliation Run
const result = await engine.reconcileTarget(
  'tenant-acme-corp',
  target,
  hrBaseline,
  [], // Active exclusion rules
  [], // SCIMBridge mapped identities
  pageFetcher,
  targetClient
);

console.log('Run Status:', result.run.status);
console.log('Orphaned Accounts Found:', result.run.orphanedCount);
console.log('SHA-256 Merkle Root Digest:', result.merkleRoot);
console.log('AWS S3 Object Lock Receipt:', result.wormReceiptId);
```

---

### Option B: Using via REST API

Start the True State API service:
```bash
npm start
```
By default, the server listens on `http://localhost:8080`.

#### 1. Trigger a Reconciliation Run
```bash
curl -X POST http://localhost:8080/api/v1/targets/target-salesforce-prod/reconcile \
  -H "Content-Type: application/json" \
  -H "X-Tenant-ID: tenant-acme-corp" \
  -d '{
    "dryRun": false,
    "overrideThreshold": 0.05
  }'
```
**Response (202 Accepted):**
```json
{
  "runId": "6b2a4df8-18e5-4f32-8419-7bc36573c099",
  "targetId": "target-salesforce-prod",
  "status": "INITIALIZED",
  "statusUrl": "/api/v1/runs/6b2a4df8-18e5-4f32-8419-7bc36573c099",
  "dryRun": false,
  "overrideThreshold": 0.05
}
```

#### 2. Inspect Run Status & Drift Findings
```bash
curl http://localhost:8080/api/v1/runs/6b2a4df8-18e5-4f32-8419-7bc36573c099
```
**Response (200 OK):**
```json
{
  "run": {
    "runId": "6b2a4df8-18e5-4f32-8419-7bc36573c099",
    "tenantId": "tenant-acme-corp",
    "status": "AWAITING_APPROVAL",
    "reportedCount": 500,
    "ingestedCount": 500,
    "driftCount": 42,
    "orphanedCount": 38,
    "circuitBreakerTripped": true,
    "circuitBreakerThreshold": 25
  },
  "findingsCount": 42
}
```

#### 3. Authorize Tripped Run via Dual-Custody Approval
When a run trips the circuit breaker (`status: AWAITING_APPROVAL`), two distinct human identities must authorize remediation:
```bash
curl -X POST http://localhost:8080/api/v1/runs/6b2a4df8-18e5-4f32-8419-7bc36573c099/authorize-remediation \
  -H "Content-Type: application/json" \
  -d '{
    "primaryApproverId": "iam-lead-uuid-1122",
    "secondaryApproverId": "compliance-officer-uuid-3344",
    "secondaryMfaTicket": "mfa_assertion_cryptographic_ticket_9988776655443322",
    "authorizedCategories": ["ORPHANED_LEAVER"]
  }'
```
*Note: If `primaryApproverId` and `secondaryApproverId` are identical, the request is rejected with `HTTP 400 Bad Request`.*

#### 4. Register a Protected Principal Exclusion Rule
Register service accounts or break-glass roles with linear-time RE2 regex and mandatory 90-day expiration:
```bash
curl -X POST http://localhost:8080/api/v1/targets/target-salesforce-prod/exclusions \
  -H "Content-Type: application/json" \
  -H "X-Tenant-ID: tenant-acme-corp" \
  -d '{
    "accountIdentifier": "^svc_jenkins_.*$",
    "matchType": "REGEX",
    "reason": "CI/CD deployment bot",
    "authorizedBy": "Security Lead",
    "expiresInDays": 90
  }'
```
*Note: Vulnerable patterns with nested quantifiers (e.g., `(a+)+$`) fail AST pre-validation with `HTTP 422 Unprocessable Entity`.*

#### 5. Verify Tamper-Proof Audit Ledger
```bash
curl http://localhost:8080/api/v1/audit/ledger \
  -H "X-Tenant-ID: tenant-acme-corp"
```
**Response:**
```json
{
  "tenantId": "tenant-acme-corp",
  "totalEntries": 1,
  "ledger": [
    {
      "auditId": 1,
      "runId": "6b2a4df8-18e5-4f32-8419-7bc36573c099",
      "targetSystem": "SALESFORCE",
      "totalScanned": 500,
      "orphanedCount": 38,
      "remediatedCount": 38,
      "merkleRootHash": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      "previousRootHash": "0000000000000000000000000000000000000000000000000000000000000000",
      "wormReceiptId": "WORM-RECEIPT-A8B9C0D1E2F3G4H5",
      "timestamp": "2026-09-23T02:41:40.123Z"
    }
  ]
}
```

---

## Production Deployment with Docker Compose

True State includes production Docker definitions and database migration scripts:

```bash
# Start PostgreSQL 16, Redis 7.2, and True State engine
docker compose up -d

# Check service logs
docker compose logs -f truestate-app
```

### PostgreSQL 16 Multi-Tenant RLS Blueprints
Located in [`sql/`](file:///c:/Users/Shashank/Karamudi/Desktop/true%20state/true-state/sql/):
- `001_schema.sql`: Full DDL for tenants, HR directory, targets, exclusion rules, runs, findings, and audit ledgers.
- `002_rls_policies.sql`: Fail-closed Row-Level Security policies enforced by `current_setting('app.current_tenant_id')`.

---

## Testing & Quality Assurance

True State enforces Test-Driven Development (TDD) and Evidence-Carrying Termination (ECT):

```bash
# Run all tests (unit, integration, and e2e)
npm test

# Run tests in watch mode
npm run test:watch

# Verify TypeScript type hygiene
npm run typecheck
```

### Test Coverage Highlights:
- **`circuit-breaker.test.ts`**: Verifies MinFloor = 3 on small orgs, scaling on mid-size orgs, and MaxCeiling = 300 on 100k-user enterprises.
- **`ast-validator.test.ts`**: Verifies rejection of ReDoS nested quantifiers `(a+)+$`, `(a*)*`, and contiguous wildcards.
- **`merkle-tree.test.ts`**: Verifies deterministic SHA-256 tree calculation and tamper-evident root divergence on finding changes.
- **`rate-limiter.test.ts`**: Verifies 20 req/s sustained throughput and dynamic pauses upon HTTP 429 `Retry-After`.
- **`freshness-guard.test.ts`**: Verifies aborts on $>24\text{h}$ stale timestamps and $>3\%$ headcount drops.
- **`oauth-mutex.test.ts`**: Simulates 20 concurrent worker threads receiving HTTP 401; verifies exactly 1 token exchange occurs.
- **`completeness.test.ts`**: Simulates mid-stream network drop; verifies run terminates with `EXTRACTION_FAILURE` and 0 revocations.
- **`dual-custody.test.ts`**: Verifies rejection of identical approver IDs and validation of secondary MFA assertion tickets.
- **`relational-drift.test.ts`**: Verifies all 4 drift categories, identity collisions, active exclusions, expired exclusions, and SCIM cooldown.
- **`e2e-reconciliation.test.ts`**: Verifies complete end-to-end reconciliation, 3-tier deprovisioning, and S3 WORM receipt generation.

---

## Solo AI Product Engineering (Deve) Artifacts

True State was engineered following the 6-Gate Solo AI Product Engineering Operating System:
- **Gate 1 & 3**: [`os/pitch.md`](file:///c:/Users/Shashank/Karamudi/Desktop/true%20state/true-state/os/pitch.md) (Appetite, Problem, Breadboards, No-Gos)
- **Gate 2**: [`os/prfaq.md`](file:///c:/Users/Shashank/Karamudi/Desktop/true%20state/true-state/os/prfaq.md) (Press Release & Cynical Challenges)
- **Gate 4**: [`os/design-note.md`](file:///c:/Users/Shashank/Karamudi/Desktop/true%20state/true-state/os/design-note.md) (Architecture, 3 Alternatives, Failure Modes)
- **Gate 6**: [`os/launch-checklist.md`](file:///c:/Users/Shashank/Karamudi/Desktop/true%20state/true-state/os/launch-checklist.md) (8-Item Pre/Post Verification Checklist)

---

## License

True State is licensed under the [Apache License, Version 2.0](LICENSE).

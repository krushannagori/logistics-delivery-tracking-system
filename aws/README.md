# AWS Cloud Deployment Architecture & Runbook

This directory contains deployment scripts, IAM security policies, database provisioning scripts, and CloudWatch telemetry configurations for deploying the **Logistics & Delivery Tracking System** to Amazon Web Services.

---

## Architecture Diagram

```
[ Internet Traffic ]
        │
        ▼
[ AWS Route 53 + CloudFront CDN ]
        │
        ▼
[ AWS EC2 Instance / ECS Cluster ]
  ├── Nginx Frontend Container (React 19, Port 80)
  ├── Spring Cloud API Gateway (Embedded Jetty, Port 8080)
  ├── Eureka Discovery Server (Port 8761)
  ├── Auth Service (Port 8081)
  ├── Shipment Service (Port 8082)
  └── Tracking Service (WebSocket STOMP, Port 8083)
        │
        ├──────────────────────┬──────────────────────┐
        ▼                      ▼                      ▼
[ Amazon RDS PostgreSQL ]  [ Amazon S3 Bucket ]  [ Amazon CloudWatch ]
(Managed Multi-AZ DB)    (Delivery Proofs/Docs)  (Centralized Logs/Alarms)
```

---

## AWS Services Configuration

### 1. Amazon EC2 (Application Host)
- **Instance Type**: `t3.medium` or `t3.large` (Amazon Linux 2023 / Ubuntu 22.04 LTS).
- **Security Group Inbound Rules**:
  - `HTTP / 80`: React Frontend
  - `HTTPS / 443`: Secure Gateway & WebSockets
  - `SSH / 22`: Admin bastion access
  - `Custom / 8080`: API Gateway
  - `Custom / 8083`: WebSocket STOMP endpoint (`/ws`)

Run the automated host provisioning script:
```bash
chmod +x aws/ec2-setup.sh
./aws/ec2-setup.sh
```

---

### 2. Amazon RDS PostgreSQL
- **Engine**: PostgreSQL 16.x
- **Instance Class**: `db.t4g.medium`
- **Multi-AZ**: Enabled for high availability
- **Databases**: `logistics_auth_db`, `logistics_shipment_db`
- **Initial Schema & Seed**: See [`aws/rds-schema.sql`](rds-schema.sql)

---

### 3. Amazon S3 (Delivery Proof Images & Documents)
- **Bucket Name**: `logistics-delivery-proofs-<account-id>`
- **Permissions**: Private bucket with Pre-Signed URL upload/download access.
- **Policy**: See [`aws/s3-policy.json`](s3-policy.json)

---

### 4. Amazon CloudWatch & Centralized Telemetry
- **Log Group**: `/aws/logistics/microservices`
- **Metrics Tracked**:
  - JVM Heap & Thread Utilization
  - HTTP 4xx / 5xx error rates
  - Active WebSocket STOMP subscriptions
  - Dispatch-to-Delivery SLA latencies
- **Config**: See [`aws/cloudwatch-config.json`](cloudwatch-config.json)

---

### 5. AWS IAM Security
- Attach the `LogisticsAppRole` with least-privilege access to S3, CloudWatch Logs, and SSM Parameter Store for environment secrets.

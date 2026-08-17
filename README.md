# Logistics & Delivery Tracking System
### Enterprise Cloud-Native Microservices Platform

[![Java 21](https://img.shields.io/badge/Java-21-orange.svg)](https://openjdk.org/projects/jdk/21/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5.0-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![Server Engine](https://img.shields.io/badge/Embedded%20Server-Jetty-blue.svg)](https://eclipse.dev/jetty/)
[![React](https://img.shields.io/badge/React-19.0.0-61dafb.svg)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![Database](https://img.shields.io/badge/PostgreSQL-16-336791.svg)](https://www.postgresql.org/)
[![Real-Time](https://img.shields.io/badge/WebSocket-STOMP%20%2B%20SockJS-yellow.svg)](https://spring.io/guides/gs/messaging-stomp-websocket/)
[![Cloud](https://img.shields.io/badge/Cloud-AWS%20(EC2%2C%20RDS%2C%20S3%2C%20CloudWatch)-232f3e.svg)](https://aws.amazon.com/)

---

## 📌 Project Summary

The **Logistics & Delivery Tracking System** is a full-stack, enterprise-grade, cloud-native logistics and supply chain tracking platform. It is engineered to manage the complete lifecycle of freight and parcels—from initial order manifest ingestion and warehouse sorting, to carrier driver assignment, live GPS telemetry broadcasting, status progression, and final delivery verification.

Built with a **Microservices Architecture** leveraging **Java 21**, **Spring Boot 3.5**, embedded **Jetty** servers (excluding default Tomcat), **PostgreSQL 16**, real-time **WebSocket + STOMP** messaging, and a modern **React 19 + Vite** frontend.

---

## 🏗️ Architecture Overview

```mermaid
graph TD
    Client["React 19 Frontend (Vite + Tailwind CSS)"] -->|HTTP / REST| Gateway["Spring Cloud API Gateway (Port 8080, Jetty)"]
    Client -->|WebSocket + STOMP| TrackingWS["Tracking Service (Port 8083, WebSocket + Jetty)"]
    
    Gateway --> Eureka["Eureka Discovery Server (Port 8761, Jetty)"]
    Gateway --> AuthService["Auth Service (Port 8081, JWT + Spring Security + Jetty)"]
    Gateway --> ShipmentService["Shipment Service (Port 8082, JPA + Jetty)"]
    Gateway --> TrackingService["Tracking Service (Port 8083, GPS + Jetty)"]

    AuthService --> PostgresDB[(PostgreSQL 16 / H2 Runtime)]
    ShipmentService --> PostgresDB
    TrackingService --> PostgresDB

    ShipmentService -.-> S3["AWS S3 (Delivery Proof Images & Docs)"]
    AllServices["All Microservices"] -.-> CloudWatch["AWS CloudWatch / Telemetry"]
```

---

## ⚙️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite, Tailwind CSS, Lucide React, Recharts, Axios, SockJS, StompJS |
| **Backend** | Java 21, Spring Boot 3.5.0, Spring Cloud 2024.0.0 |
| **Web Server** | **Embedded Jetty** (`spring-boot-starter-jetty`) |
| **Security** | Spring Security 6 + JJWT 0.12.6 (Role-Based RBAC) |
| **Database & ORM** | PostgreSQL 16 / Spring Data JPA / Hibernate |
| **Real-Time Streaming**| WebSocket + STOMP Protocol + SockJS fallback |
| **API Documentation** | OpenAPI 3.0 + Swagger UI (`springdoc-openapi-starter-webmvc-ui`) |
| **Cloud Services** | AWS EC2, Amazon RDS PostgreSQL, Amazon S3, AWS CloudWatch, AWS IAM |
| **DevOps & Containers**| Docker, Docker Compose, GitHub Actions CI/CD |

---

## 📦 Microservices Breakdown

### 1. `eureka-server` (Port `8761`)
- Netflix Eureka Service Registry & Discovery server running on embedded Jetty.
- Dynamic registration and health heartbeat monitoring for all downstream microservices.

### 2. `api-gateway` (Port `8080`)
- Spring Cloud Gateway edge router.
- Handles reverse proxying, CORS policies for React (`http://localhost:5173`), request validation, and routing.

### 3. `auth-service` (Port `8081`)
- Spring Security + JWT authentication and authorization engine.
- Roles: `ROLE_ADMIN`, `ROLE_DISPATCHER`, `ROLE_DRIVER`, `ROLE_CUSTOMER`.
- Endpoints: User registration, login, token verification, and delivery agent fleet directory.

### 4. `shipment-service` (Port `8082`)
- Core shipment lifecycle management with PostgreSQL/JPA persistence.
- Full CRUD, driver assignment, status transitions (`ORDER_RECEIVED`, `PICKED_UP`, `IN_TRANSIT`, `OUT_FOR_DELIVERY`, `DELIVERED`, `DELAYED`), S3 proof document metadata, and immutable audit logs.

### 5. `tracking-service` (Port `8083`)
- Real-time live tracking hub with embedded Jetty WebSocket container.
- STOMP message broker broadcasting live GPS coordinates and telemetry to `/topic/shipment/{trackingNumber}`.

---

## 🖥️ UI Screens & Application Features

### 1. 🗺️ Live Route Tracking Dashboard
- Operations dispatch console with real-time GPS telemetry, polyline route paths, vehicle markers, and live ETA countdowns.
- Interactive status filters and delivery schedule queue.

### 2. 📊 Shipment Analytics Dashboard (SHIPNOW)
- Active shipment volume (1,284), on-time SLA delivery performance (94.3%), and revenue metrics ($82,450).
- Year-over-year shipment comparative curves and profit summary ($624,550).
- Modal share breakdown donut chart (Road, Ocean, Air, Rail Freight) and product categories share.
- Shipment alerts feed for customs clearance holds, weather delays, and address corrections.

### 3. 🏢 Enterprise Shipment Management Console (VAULT Hub)
- Mission control for multi-fleet operations: Total Shipments (25,067), Orders in Transit (20,215), Unit cost per order ($15), Final-mile volume (1,960).
- Quality ratios: 82% Success Rate and 18% Return Rate target gauges.
- Shipment On Road metrics (200 On Route: 100 Ongoing, 40 Stand-Beside, 60 Near Destination).
- Live Driver Mitchel profile with real-time check-in log.

### 4. 📦 Customer Tracking History Portal
- Public tracking interface for parcel `#294846` with scheduled delivery banner.
- Milestone timeline checkpoints (Order Dispatched $\rightarrow$ Hub Sorting $\rightarrow$ Central Warehouse $\rightarrow$ Destination Handover).
- Shipping cost breakdown ($30.00) with PDF receipt download and instant payment verification.
- Interactive mobile app view showing delivery courier artwork and live ETA.

---

## 🚀 Quick Start Guide

### Prerequisites
- **Java 21 JDK**
- **Apache Maven 3.9+**
- **Node.js 20+ & npm**
- **Docker & Docker Compose** (Optional for container stack)

### Option A: Run with Docker Compose
```bash
# Clone the repository
git clone https://github.com/krushannagori/logistics-delivery-tracking-system.git
cd logistics-delivery-tracking-system

# Build and start all services (Postgres, Eureka, Gateway, Auth, Shipment, Tracking, Frontend)
docker compose up -d --build
```
Access points:
- Frontend UI: `http://localhost:3000` (or `http://localhost:5173` locally)
- API Gateway: `http://localhost:8080`
- Eureka Discovery Dashboard: `http://localhost:8761`
- Swagger UI Documentation: `http://localhost:8081/swagger-ui.html`, `http://localhost:8082/swagger-ui.html`

### Option B: Run Locally

1. **Build Backend Microservices**:
   ```bash
   mvn clean package -DskipTests
   ```
2. **Start Backend Services**:
   - `java -jar eureka-server/target/eureka-server.jar`
   - `java -jar api-gateway/target/api-gateway.jar`
   - `java -jar auth-service/target/auth-service.jar`
   - `java -jar shipment-service/target/shipment-service.jar`
   - `java -jar tracking-service/target/tracking-service.jar`
3. **Start Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

---

## 🌿 GitHub Collaboration Strategy

This project adheres to the Git branching model specified in the architectural design:

```
main (stable production releases)
 └── develop (integration & feature staging)
      ├── feature/auth-module (JWT & Spring Security RBAC)
      ├── feature/shipment-service (JPA persistence & lifecycle CRUD)
      ├── feature/live-tracking-ui (WebSocket STOMP & map telemetry)
      └── feature/admin-dashboard (SHIPNOW & VAULT analytics consoles)
```

---

## 👨‍💻 Author & Repository

- **Repository**: [https://github.com/krushannagori/logistics-delivery-tracking-system](https://github.com/krushannagori/logistics-delivery-tracking-system)
- **Author**: **Krishna Nagori** ([@krushannagori](https://github.com/krushannagori))
- **Email**: `krishnanagori.pvt@gmail.com`

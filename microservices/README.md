# Wedding Dress Rental - Cloud-Native Microservices Architecture

A production-grade wedding dress rental platform demonstrating cloud-native principles with synchronous REST APIs and asynchronous event-driven messaging.

## Services Overview

| Service                  | Port  | Purpose                             | Technology                      |
| ------------------------ | ----- | ----------------------------------- | ------------------------------- |
| **API Gateway**          | 4000  | Single entry point for all requests | Express + http-proxy-middleware |
| **Auth Service**         | 4001  | User signup/login, JWT tokens       | Express + MongoDB + bcryptjs    |
| **Product Service**      | 4002  | Wedding dress catalog               | Express + MongoDB               |
| **Cart Service**         | 4003  | Shopping cart management            | Express + MongoDB               |
| **Upload Service**       | 4004  | Image upload and serving            | Express + Multer                |
| **Notification Service** | 4005  | Async event processing              | Express + RabbitMQ + AMQP       |
| **MongoDB**              | 27017 | Document database                   | MongoDB 7                       |
| **RabbitMQ**             | 5672  | Message broker                      | RabbitMQ 3-management           |

## Quick Start (Docker Compose)

### Prerequisites

- Docker and Docker Compose installed
- Ports 4000-4005, 27017, 5672 available

### Fresh Deployment

```bash
cd microservices

# Clean previous state
docker compose down -v --remove-orphans

# Start all services (will wait until all are healthy)
docker compose up -d --build --wait

# Verify status
docker compose ps
```

**Expected output:**

```
NAME                       STATUS
wedding_mongodb            Healthy
rabbitmq                   Healthy
auth_service               Healthy
product_service            Healthy
cart_service               Healthy
upload_service             Healthy
notification_service       Healthy
api_gateway                Healthy
```

## Communication Patterns

### Synchronous REST (Request-Response)

Used for user-facing operations requiring immediate feedback:

```bash
# Get all products
curl http://localhost:4000/products/allproduct

# Create account
curl -X POST http://localhost:4000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123"
  }'

# Add to cart (requires JWT token)
curl -X POST http://localhost:4000/cart/addtocart \
  -H "Content-Type: application/json" \
  -H "auth-token: YOUR_JWT_TOKEN" \
  -d '{"itemId": "001", "quantity": 1, "price": 2500}'
```

### Asynchronous Events (Event-Driven)

Used for notifications and workflows that don't require immediate response:

```
Signup Workflow:
1. Frontend sends POST /auth/signup
2. Auth Service creates user, saves to MongoDB
3. Auth Service publishes "user.signup" event to RabbitMQ
4. Auth Service returns JWT token immediately (no waiting)
5. Notification Service receives event asynchronously from RabbitMQ queue
6. Notification Service logs welcome message and processes notification
```

**View async event history:**

```bash
curl http://localhost:4005/events
```

## API Reference

### Auth Service

```
POST /auth/signup
{
  "username": "Jane Doe",
  "email": "jane@example.com",
  "password": "SecurePass123"
}
Response: { "success": true, "token": "...", "userId": "..." }

POST /auth/login
{
  "email": "jane@example.com",
  "password": "SecurePass123"
}
Response: { "success": true, "token": "...", "userId": "..." }

POST /auth/verify-token
Headers: auth-token: <JWT_TOKEN>
Response: { "valid": true, "user": { "id": "..." } }
```

### Product Service

```
GET /products/allproduct
Response: [
  {
    "id": "001",
    "name": "Ivory Ball Gown",
    "new_price": 2500,
    "old_price": 3500,
    "image": "https://...",
    "description": "..."
  },
  ...
]
```

### Cart Service

```
POST /cart/addtocart
Headers: auth-token: <JWT_TOKEN>
Body: { "itemId": "001", "quantity": 1, "price": 2500 }
Response: { "success": true }

POST /cart/removefromcart
Headers: auth-token: <JWT_TOKEN>
Body: { "itemId": "001" }
Response: { "success": true }

POST /cart/getcart
Headers: auth-token: <JWT_TOKEN>
Response: { "cartData": [...], "success": true }
```

### Notification Service

```
GET /events
Response: {
  "count": 2,
  "events": [
    {
      "timestamp": "2024-01-15T10:30:45.123Z",
      "type": "user.signup",
      "message": "Welcome email sent to john@example.com! Account created for John Doe.",
      "eventData": {
        "userId": "...",
        "name": "John Doe",
        "email": "john@example.com"
      }
    },
    ...
  ]
}
```

## Demo Credentials

```
Email:    demo@weddingrentals.local
Password: Demo@123
```

Use these credentials to immediately test cart flows without creating a new account.

## Seed Data

The platform comes with pre-loaded data:

**6 Wedding Dresses:**

1. Ivory Ball Gown - $2,500
2. Champagne Mermaid Dress - $2,800
3. Pearl Embellished A-Line - $3,000
4. Minimal Satin Bridal - $2,600
5. Royal Veil Premium Set - $3,200
6. Garden Ceremony Off-Shoulder - $2,700

**Demo User:**

- Email: demo@weddingrentals.local
- Password: Demo@123
- Pre-populated with empty cart

Data is automatically seeded from `mongo-init/01-seed-products.js` on first MongoDB startup.

## Health Checks

All services expose health endpoints:

```bash
curl http://localhost:4000/health   # API Gateway
curl http://localhost:4001/health   # Auth Service
curl http://localhost:4002/health   # Product Service
curl http://localhost:4003/health   # Cart Service
curl http://localhost:4004/health   # Upload Service
curl http://localhost:4005/health   # Notification Service
```

Response format:

```json
{
  "success": true,
  "service": "auth-service",
  "db": "connected",
  "rabbitmq": "connected"
}
```

## Monitoring & Debugging

### View Logs

```bash
# All services
docker compose logs

# Specific service
docker compose logs notification-service -f

# Follow in real-time
docker compose logs -f
```

### Access MongoDB

```bash
docker exec -it wedding_mongodb mongosh -u admin -p adminpass

> show dbs
> use wedding_db
> db.users.find()
> db.products.find()
> db.carts.find()
```

### RabbitMQ Management UI

**URL:** http://localhost:15672  
**Username:** guest  
**Password:** guest

Navigate to the "Queues" tab to view the `user-events` queue and monitor message flow.

### Check Running Containers

```bash
docker compose ps
```

### Stop All Services

```bash
docker compose down
```

### Stop and Remove Data

```bash
docker compose down -v --remove-orphans
```

## Architecture Diagram

```
Frontend (React)          Admin Dashboard
    ↓                            ↓
    └──────────────┬─────────────┘
                   ↓
            API Gateway (4000)
                   ↓
        ┌──────────┼──────────┐
        ↓          ↓          ↓
    Auth-Svc   Product-Svc   Cart-Svc
    (4001)       (4002)       (4003)
        │          │          │
        └──────────┴──────────┘
                   ↓
            MongoDB (wedding_db)

    Auth-Svc publishes events
        ↓
    RabbitMQ (Port 5672)
        ↓
Notification-Svc (4005) consumes
```

## Event-Driven Flow

```
User Signup:
1. POST /auth/signup with credentials
2. Auth-Svc validates and creates user (sync)
3. Auth-Svc publishes "user.signup" event to RabbitMQ (fire & forget)
4. Auth-Svc returns JWT token immediately
5. Notification-Svc asynchronously receives event from queue
6. Notification-Svc logs and processes notification
7. No coupling between services—Notification-Svc can be down/slow without affecting signup
```

## Scaling Strategy

### Local Development

Current setup runs all services on single machine (suitable for development).

### Production Scaling

**Option 1: Docker Compose Scale**

```bash
docker compose up -d --scale auth-service=3 --scale product-service=2
```

**Option 2: Kubernetes**

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: auth-service
spec:
  replicas: 3
  selector:
    matchLabels:
      app: auth-service
  template:
    metadata:
      labels:
        app: auth-service
    spec:
      containers:
        - name: auth-service
          image: wedding-rental/auth-service:latest
          ports:
            - containerPort: 4001
          env:
            - name: MONGODB_URI
              valueFrom:
                secretKeyRef:
                  name: mongodb-secrets
                  key: uri
```

**Option 3: Managed Cloud Services**

- AWS ECS Fargate
- Google Cloud Run
- Azure Container Instances

## Environment Variables

### Auth Service (.env)

```
PORT=4001
MONGODB_URI=mongodb://admin:adminpass@mongodb:27017/wedding_db?authSource=admin
JWT_SECRET=secret_ecom
CART_SERVICE_URL=http://cart-service:4003
INTERNAL_SERVICE_KEY=change_me
RABBITMQ_URL=amqp://guest:guest@rabbitmq:5672
RABBITMQ_QUEUE=user-events
```

### Product Service (.env)

```
PORT=4002
MONGODB_URI=mongodb://admin:adminpass@mongodb:27017/wedding_db?authSource=admin
```

### Cart Service (.env)

```
PORT=4003
MONGODB_URI=mongodb://admin:adminpass@mongodb:27017/wedding_db?authSource=admin
JWT_SECRET=secret_ecom
INTERNAL_SERVICE_KEY=change_me
```

### Notification Service (.env)

```
PORT=4005
RABBITMQ_URL=amqp://guest:guest@rabbitmq:5672
RABBITMQ_QUEUE=user-events
```

**⚠️ Production Security:**

- Change JWT_SECRET to strong random value
- Change INTERNAL_SERVICE_KEY for service-to-service auth
- Use environment-specific MongoDB credentials
- Consider HashiCorp Vault or cloud provider secrets manager

## File Structure

```
microservices/
├── docker-compose.yml           # Orchestrates all services
├── mongo-init/
│   └── 01-seed-products.js     # MongoDB initialization script
├── api-gateway/
│   ├── Dockerfile
│   ├── package.json
│   └── index.js
├── services/
│   ├── auth-service/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── .env
│   │   ├── index.js
│   │   └── models/
│   │       └── UserAuth.js
│   ├── product-service/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── .env
│   │   ├── index.js
│   │   └── models/
│   │       └── Product.js
│   ├── cart-service/
│   ├── upload-service/
│   └── notification-service/    # NEW: Async event consumer
│       ├── Dockerfile
│       ├── package.json
│       ├── .env
│       └── index.js
└── README.md                    # This file
```

## Key Features

✅ **Microservices Architecture** - Loosely coupled, independently deployable services  
✅ **Synchronous Communication** - REST APIs for immediate responses  
✅ **Asynchronous Messaging** - Event-driven architecture with RabbitMQ  
✅ **Docker Containerization** - Reproducible deployments  
✅ **Service Health Checks** - Automatic failure detection and recovery  
✅ **Seed Data** - Pre-populated products and demo user  
✅ **JWT Authentication** - Secure token-based auth across services  
✅ **Local MongoDB** - Persistent storage with automatic initialization  
✅ **API Gateway** - Single entry point for all client requests  
✅ **Scalable Design** - Ready for Kubernetes and cloud deployment

## Production Deployment

For production deployment, consider:

1. **Secrets Management**: Use cloud provider (AWS Secrets Manager, GCP Secret Manager)
2. **Orchestration**: Deploy to Kubernetes or managed container service
3. **Monitoring**: ELK Stack, Prometheus, Datadog for observability
4. **Database**: MongoDB Atlas or managed MongoDB service
5. **Message Queue**: AWS SQS or managed RabbitMQ service
6. **Load Balancing**: AWS ALB, GCP Load Balancer, Nginx
7. **SSL/TLS**: Enable HTTPS on all external endpoints
8. **Rate Limiting**: Implement API rate limiting and DDoS protection
9. **Logging**: Centralized logging for all services
10. **CI/CD**: GitHub Actions, GitLab CI, or Jenkins pipeline

## Troubleshooting

| Issue                   | Solution                                                            |
| ----------------------- | ------------------------------------------------------------------- |
| Services won't start    | Run `docker compose down -v --remove-orphans` first                 |
| Health checks failing   | Wait 30 seconds for services to fully initialize                    |
| Products empty          | Check `docker compose logs mongodb` for seed errors                 |
| Events not appearing    | Restart notification: `docker compose restart notification-service` |
| Port already in use     | Check `docker ps` for conflicting containers                        |
| JWT invalid             | Get fresh token from login endpoint                                 |
| RabbitMQ not connecting | Ensure rabbitmq container reached Healthy status                    |

## Next Steps

1. Follow the [5-minute demo script](../DEMO_SCRIPT.md)
2. Read the [architecture report](../ARCHITECTURE_REPORT.md)
3. Explore the [frontend](../frontend/README.md)
4. Explore the [admin dashboard](../admin/README.md)

## License

This project is part of a cloud computing course assignment.

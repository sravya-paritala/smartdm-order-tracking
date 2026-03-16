# Smart DM Order Tracking System

Production-style starter implementation for an Instagram order workflow:

- Mobile app: React Native (Expo)
- API: Node.js + Express
- Database: MongoDB

## Project Structure

- `mobile/` React Native app for seller and customer tracking
- `server/` Express API with JWT auth and MongoDB models

## Backend Setup

1. Go to `server` and copy `.env.example` to `.env`.
2. Set your MongoDB URI and JWT secret.
3. Install and run:

```bash
npm install
npm run dev
```

Server default URL: `http://localhost:5000`

## Mobile Setup

1. Go to `mobile`.
2. Install and run:

```bash
npm install
npm start
```

3. Update API host in `mobile/src/api/client.js` if needed:

- Android emulator: `http://10.0.2.2:5000/api`
- iOS simulator: `http://localhost:5000/api`
- Physical device: your machine LAN IP

## Implemented Features

### Seller

- Login and registration
- Dashboard with: today's orders, pending payments, delivered orders, today's revenue
- Recent orders on dashboard
- Create order with sectioned form and auto total
- Auto generated unique order ID (`SDM-...`)
- Orders card list with edit and delete
- Revenue page with weekly/monthly/pending amounts
- Weekly bar chart from live order data
- Logout

### Customer

- Order ID tracking screen
- Status-only visibility (order/payment/tracking reference)

## API Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/orders/track/:orderId`
- `GET /api/orders`
- `POST /api/orders`
- `PUT /api/orders/:id`
- `DELETE /api/orders/:id`
- `GET /api/analytics/dashboard`
- `GET /api/analytics/revenue`
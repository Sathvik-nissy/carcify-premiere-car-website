# Carcify — Setup Guide

## Prerequisites
- Node.js (v18+)
- MongoDB running locally on port 27017

## 1. Start MongoDB
Make sure MongoDB is running:
```
mongod
```

## 2. Install & seed backend
```bash
cd carcify-server
npm install
npm run seed
```

Expected output:
```
MongoDB connected
All collections cleared
Created 2 users
Created 15 cars
Created 16 customization options
Created 6 showrooms
Created 31 inventory records

=== Seed Complete ===
Admin login:    admin@carcify.com / Admin@123
Customer login: john@example.com / John@123
```

## 3. Start backend
```bash
npm run dev
# Server runs on http://localhost:5000
```

## 4. Install & start frontend (new terminal)
```bash
cd carcify-client
npm install
npm run dev
# App runs on http://localhost:5173
```

## 5. Open browser
Navigate to `http://localhost:5173`

You will be redirected to the login page. Use:
- **Customer:** john@example.com / John@123
- **Admin:** admin@carcify.com / Admin@123

---

## API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | Public | Register new user |
| POST | /api/auth/login | Public | Login and get JWT token |
| GET | /api/cars | Required | Get all cars (supports filters) |
| GET | /api/cars/:id | Required | Get single car |
| POST | /api/cars | Admin | Add a car |
| PUT | /api/cars/:id | Admin | Update a car |
| DELETE | /api/cars/:id | Admin | Delete a car |
| GET | /api/showrooms | Required | Get all showrooms |
| GET | /api/showrooms/:id | Required | Get single showroom |
| GET | /api/inventory/car/:carId | Required | Get showrooms for a car |
| GET | /api/inventory/showroom/:id | Required | Get cars in a showroom |
| POST | /api/inventory | Admin | Add inventory record |
| GET | /api/favorites | Required | Get user's favorites |
| POST | /api/favorites | Required | Add to favorites |
| DELETE | /api/favorites/:id | Required | Remove from favorites |
| GET | /api/customizations | Required | Get customization options |
| GET | /api/customizations/check | Required | Check showroom availability |
| POST | /api/customizations/requests | Required | Submit customization request |
| GET | /api/customizations/my-requests | Required | Get user's requests |
| PUT | /api/customizations/requests/:id/status | Admin | Update request status |

## Car Filter Query Params
```
GET /api/cars?brand=BMW&fuelType=Petrol&transmission=Automatic&priceMin=100000&priceMax=200000
```

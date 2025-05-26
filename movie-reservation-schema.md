
# 🎬 Movie Reservation System - Backend Data Structure

## 🏗️ Entity-Based Schema Overview

---

### 1. Movies
```json
{
  "_id": "ObjectId",
  "title": "Dune: Part Two",
  "description": "Sci-fi epic...",
  "genre": ["Action", "Sci-Fi"],
  "duration": 165,
  "language": "English",
  "releaseDate": "ISODate",
  "rating": "PG-13",
  "posterUrl": "https://cdn...",
  "trailerUrl": "https://youtube...",
  "createdAt": "ISODate",
  "updatedAt": "ISODate"
}
```

---

### 2. Theaters
```json
{
  "_id": "ObjectId",
  "name": "PVR Pacific Mall",
  "city": "Delhi",
  "address": "Pacific Mall, Subhash Nagar...",
  "screens": ["ObjectId"],
  "createdAt": "ISODate",
  "updatedAt": "ISODate"
}
```

---

### 3. Screens
```json
{
  "_id": "ObjectId",
  "name": "Screen 1",
  "theaterId": "ObjectId",
  "totalSeats": 120,
  "layout": [
    ["A1", "A2", "A3", "A4"],
    ["B1", "B2", "B3", "B4"]
  ],
  "createdAt": "ISODate",
  "updatedAt": "ISODate"
}
```

---

### 4. Shows
```json
{
  "_id": "ObjectId",
  "movieId": "ObjectId",
  "screenId": "ObjectId",
  "theaterId": "ObjectId",
  "date": "2025-05-24",
  "time": "10:30 AM",
  "format": "2D",
  "language": "English",
  "price": {
    "normal": 200,
    "premium": 300,
    "launge":500
  },
  "createdAt": "ISODate",
  "updatedAt": "ISODate"
}
```

---

### 5. Reservations / Bookings
```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "showId": "ObjectId",
  "seats": ["B2", "B3"],
  "totalAmount": 600,
  "status": "confirmed",
  "paymentId": "razorpay_xyz",
  "createdAt": "ISODate"
}
```

---

### 6. Users
```json
{
  "_id": "ObjectId",
  "name": "Shabby Dev",
  "email": "shabby@email.com",
  "passwordHash": "hashed-password",
  "phone": "9876543210",
  "bookings": ["ObjectId"],
  "createdAt": "ISODate",
  "updatedAt": "ISODate"
}
```

---

## 🔄 Relations Summary

| Entity     | Related To          |
|------------|---------------------|
| Movies     | Shows               |
| Theaters   | Screens, Shows      |
| Screens    | Theaters, Shows     |
| Shows      | Movies, Screens     |
| Bookings   | Users, Shows        |

---

## 🔥 Tech Notes

- Use **MongoDB** or **PostgreSQL** with Mongoose/Prisma/Sequelize.
- Add indexes on `showId`, `theaterId`, `movieId` for fast lookups.
- Handle seat availability dynamically (based on `bookings`).


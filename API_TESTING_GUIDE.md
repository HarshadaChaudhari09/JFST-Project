# ServiceHub - API Testing Guide

## 📚 Testing with Postman/Insomnia

### Setup

1. **Download Postman** or **Insomnia**
2. **Create a new workspace**
3. **Set Base URL** as an environment variable:
   ```
   BASE_URL: http://localhost:5000/api
   TOKEN: (Get after login)
   ```

---

## 🔐 Authentication Endpoints

### 1. Register New User
```
POST {{BASE_URL}}/auth/register

Body (JSON):
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "Test@123",
  "role": "user"
}

Response (200):
{
  "user": { ... },
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "..."
}
```

### 2. Login
```
POST {{BASE_URL}}/auth/login

Body (JSON):
{
  "email": "john@example.com",
  "password": "Test@123"
}

Response (200):
{
  "user": { ... },
  "token": "...",
  "refreshToken": "..."
}
```

### 3. Get Current User
```
GET {{BASE_URL}}/auth/me

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "_id": "...",
  "email": "john@example.com",
  "firstName": "John",
  ...
}
```

### 4. Change Password
```
POST {{BASE_URL}}/auth/change-password

Headers:
Authorization: Bearer {{TOKEN}}

Body (JSON):
{
  "currentPassword": "Test@123",
  "newPassword": "NewPass@123"
}

Response (200):
{
  "message": "Password changed successfully"
}
```

### 5. Logout
```
POST {{BASE_URL}}/auth/logout

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "message": "Logged out successfully"
}
```

---

## 👤 User Management Endpoints

### 6. Get Profile
```
GET {{BASE_URL}}/users/profile

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "_id": "...",
  "email": "john@example.com",
  "firstName": "John",
  ...
}
```

### 7. Update Profile
```
PUT {{BASE_URL}}/users/profile

Headers:
Authorization: Bearer {{TOKEN}}

Body (JSON):
{
  "firstName": "John",
  "lastName": "Smith",
  "phone": "9876543210",
  "address": "123 Main St"
}

Response (200):
{
  "message": "Profile updated",
  "user": { ... }
}
```

### 8. Delete Account
```
DELETE {{BASE_URL}}/users/account

Headers:
Authorization: Bearer {{TOKEN}}

Body (JSON):
{
  "password": "Test@123"
}

Response (200):
{
  "message": "Account deleted successfully"
}
```

---

## 🛠️ Service Endpoints

### 9. Create Service (Provider Only)
```
POST {{BASE_URL}}/services

Headers:
Authorization: Bearer {{TOKEN}}

Body (JSON):
{
  "name": "Home Cleaning",
  "category": "cleaning",
  "basePrice": 500,
  "duration": 2,
  "description": "Professional home cleaning service"
}

Response (201):
{
  "_id": "...",
  "name": "Home Cleaning",
  ...
}
```

### 10. Get All Services
```
GET {{BASE_URL}}/services?category=cleaning&minPrice=100&maxPrice=1000&search=cleaning

Response (200):
{
  "services": [ ... ],
  "total": 10,
  "pages": 2
}
```

### 11. Get Service by ID
```
GET {{BASE_URL}}/services/:serviceId

Response (200):
{
  "_id": "...",
  "name": "Home Cleaning",
  "provider": { ... },
  ...
}
```

### 12. Update Service
```
PUT {{BASE_URL}}/services/:serviceId

Headers:
Authorization: Bearer {{TOKEN}}

Body (JSON):
{
  "basePrice": 600,
  "description": "Updated description"
}

Response (200):
{
  "message": "Service updated",
  "service": { ... }
}
```

### 13. Delete Service
```
DELETE {{BASE_URL}}/services/:serviceId

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "message": "Service deleted"
}
```

### 14. Search Nearby Services
```
GET {{BASE_URL}}/services/nearby?longitude=77.2&latitude=28.6&radius=10

Response (200):
{
  "services": [ ... ]
}
```

---

## 📅 Booking Endpoints

### 15. Create Booking
```
POST {{BASE_URL}}/bookings

Headers:
Authorization: Bearer {{TOKEN}}

Body (JSON):
{
  "serviceId": "...",
  "providerId": "...",
  "serviceDate": "2024-01-15",
  "timeSlot": "10:00 AM - 12:00 PM",
  "location": "123 Main St, Delhi"
}

Response (201):
{
  "_id": "...",
  "status": "pending",
  ...
}
```

### 16. Get My Bookings (User)
```
GET {{BASE_URL}}/bookings/my-bookings

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "bookings": [ ... ]
}
```

### 17. Get Provider Bookings
```
GET {{BASE_URL}}/bookings/provider-bookings

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "bookings": [ ... ]
}
```

### 18. Get Booking by ID
```
GET {{BASE_URL}}/bookings/:bookingId

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "_id": "...",
  "service": { ... },
  "provider": { ... },
  ...
}
```

### 19. Update Booking Status
```
PUT {{BASE_URL}}/bookings/:bookingId/status

Headers:
Authorization: Bearer {{TOKEN}}

Body (JSON):
{
  "status": "accepted"  // or "confirmed", "completed", etc
}

Response (200):
{
  "message": "Booking status updated",
  "booking": { ... }
}
```

### 20. Cancel Booking
```
PUT {{BASE_URL}}/bookings/:bookingId/cancel

Headers:
Authorization: Bearer {{TOKEN}}

Body (JSON):
{
  "reason": "Provider unable to serve"
}

Response (200):
{
  "message": "Booking cancelled",
  "booking": { ... }
}
```

---

## ⭐ Review Endpoints

### 21. Create Review
```
POST {{BASE_URL}}/reviews

Headers:
Authorization: Bearer {{TOKEN}}

Body (JSON):
{
  "bookingId": "...",
  "rating": 5,
  "comment": "Excellent service!",
  "qualityRating": 5,
  "behaviorRating": 5,
  "timelinessRating": 4
}

Response (201):
{
  "_id": "...",
  "rating": 5,
  ...
}
```

### 22. Get Service Reviews
```
GET {{BASE_URL}}/reviews/service/:serviceId

Response (200):
{
  "reviews": [ ... ],
  "averageRating": 4.5
}
```

### 23. Get Provider Reviews
```
GET {{BASE_URL}}/reviews/provider/:providerId

Response (200):
{
  "reviews": [ ... ],
  "averageRating": 4.7
}
```

### 24. Update Review
```
PUT {{BASE_URL}}/reviews/:reviewId

Headers:
Authorization: Bearer {{TOKEN}}

Body (JSON):
{
  "rating": 4,
  "comment": "Good service"
}

Response (200):
{
  "message": "Review updated",
  "review": { ... }
}
```

### 25. Delete Review
```
DELETE {{BASE_URL}}/reviews/:reviewId

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "message": "Review deleted"
}
```

---

## 💳 Payment Endpoints

### 26. Create Order
```
POST {{BASE_URL}}/payments/create-order

Headers:
Authorization: Bearer {{TOKEN}}

Body (JSON):
{
  "bookingId": "..."
}

Response (200):
{
  "orderId": "order_123456",
  "amount": 500,
  "currency": "INR"
}
```

### 27. Verify Payment
```
POST {{BASE_URL}}/payments/verify-payment

Headers:
Authorization: Bearer {{TOKEN}}

Body (JSON):
{
  "orderId": "order_123456",
  "paymentId": "pay_123456",
  "signature": "signature..."
}

Response (200):
{
  "success": true,
  "payment": { ... }
}
```

### 28. Get Payment Details
```
GET {{BASE_URL}}/payments/:paymentId

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "_id": "...",
  "booking": { ... },
  "amount": 500,
  ...
}
```

### 29. Refund Payment
```
POST {{BASE_URL}}/payments/:paymentId/refund

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "message": "Refund processed",
  "refund": { ... }
}
```

---

## 👨‍💼 Provider Endpoints

### 30. Get Provider Profile
```
GET {{BASE_URL}}/providers/profile

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "businessName": "John's Services",
  "services": [ ... ],
  "stats": {
    "totalBookings": 150,
    "completedBookings": 145,
    ...
  }
}
```

### 31. Get Provider Stats
```
GET {{BASE_URL}}/providers/stats

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "totalBookings": 150,
  "completedBookings": 145,
  "cancelledBookings": 2,
  "totalEarnings": 50000,
  "averageRating": 4.8
}
```

---

## 💬 Chat Endpoints

### 32. Send Message
```
POST {{BASE_URL}}/chat/messages

Headers:
Authorization: Bearer {{TOKEN}}

Body (JSON):
{
  "bookingId": "...",
  "message": "Hello, when will you arrive?"
}

Response (201):
{
  "_id": "...",
  "bookingId": "...",
  "message": "Hello, when will you arrive?",
  ...
}
```

### 33. Get Chat Messages
```
GET {{BASE_URL}}/chat/messages/:bookingId

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "messages": [ ... ]
}
```

### 34. Get Conversations
```
GET {{BASE_URL}}/chat/conversations

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "conversations": [ ... ]
}
```

### 35. Mark Message as Read
```
PUT {{BASE_URL}}/chat/messages/:messageId/read

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "message": "Marked as read"
}
```

---

## 🔧 Admin Endpoints

### 36. Get Dashboard Stats
```
GET {{BASE_URL}}/admin/dashboard

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "totalUsers": 100,
  "totalProviders": 20,
  "totalBookings": 500,
  "totalRevenue": 250000,
  ...
}
```

### 37. Get All Users
```
GET {{BASE_URL}}/admin/users

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "users": [ ... ],
  "total": 100
}
```

### 38. Suspend User
```
PUT {{BASE_URL}}/admin/users/:userId/suspend

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "message": "User suspended",
  "user": { ... }
}
```

### 39. Verify Provider
```
PUT {{BASE_URL}}/admin/providers/:providerId/verify

Headers:
Authorization: Bearer {{TOKEN}}

Response (200):
{
  "message": "Provider verified",
  "provider": { ... }
}
```

---

## 📊 Testing Sequence

### Complete User Flow:

1. **Register** → Get token
2. **Login** → Verify token
3. **Browse Services** → Get services list
4. **View Service** → Get service details
5. **Create Booking** → Get booking ID
6. **Make Payment** → Verify payment
7. **View Booking** → Confirm booking details
8. **Write Review** → Add feedback

---

## 🧪 Test Data

### Test User Credentials
```
Email: test@example.com
Password: Test@123
```

### Test Provider Credentials
```
Email: provider@example.com
Password: Test@123
Role: provider
```

### Test Admin Credentials
```
Email: admin@example.com
Password: Test@123
Role: admin
```

### Razorpay Test Card
```
Card Number: 4111 1111 1111 1111
Expiry: Any future date (e.g., 12/25)
CVV: Any 3-digit number (e.g., 123)
```

---

## ✅ Quick Checklist

- [ ] Test auth endpoints
- [ ] Test service endpoints
- [ ] Test booking workflow
- [ ] Test payment flow
- [ ] Test review creation
- [ ] Test chat messages
- [ ] Test provider endpoints
- [ ] Test admin endpoints
- [ ] Test error scenarios
- [ ] Verify response formats

---

**Happy Testing! 🧪**

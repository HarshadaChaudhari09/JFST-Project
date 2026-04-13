# ServiceHub - Local Services Booking System

A complete full-stack web application for booking local services like plumbing, electrical work, cleaning, and more.

## 🚀 Features

### Core Features
- ✅ User Authentication (JWT-based)
- ✅ Role-based Access (User, Provider, Admin)
- ✅ Service Listings with Filters
- ✅ Advanced Booking System
- ✅ Ratings & Reviews
- ✅ Payment Integration (Razorpay)
- ✅ Real-time Chat (Socket.io)

### Advanced Features
- 🤖 AI-based Service Recommendations
- 📍 Location-based Provider Matching
- 💬 Real-time Chat System
- 💰 Dynamic Pricing
- 📧 Email Notifications
- 📱 Responsive Design
- 🌙 Modern UI with Tailwind CSS

## 📁 Project Structure

```
ServiceHub/
├── backend/
│   ├── models/              # MongoDB schemas
│   ├── controllers/         # Business logic
│   ├── routes/             # API routes
│   ├── middleware/         # Auth, error handling
│   ├── services/           # Email, payment, etc.
│   ├── config/             # Database config
│   ├── utils/              # Helper functions
│   ├── server.js           # Express server
│   ├── package.json        # Dependencies
│   └── .env                # Environment variables
│
└── frontend/
    ├── src/
    │   ├── components/     # React components
    │   ├── pages/         # Page components
    │   ├── services/      # API calls
    │   ├── utils/         # Helper utilities
    │   ├── styles/        # CSS files
    │   ├── App.js         # Main app component
    │   └── index.js       # Entry point
    ├── public/            # Static files
    ├── package.json       # Dependencies
    └── tailwind.config.js # Tailwind config
```

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB + Mongoose
- **Authentication:** JWT
- **Real-time:** Socket.io
- **Payments:** Razorpay / Stripe
- **Email:** Nodemailer

### Frontend
- **Library:** React.js
- **Styling:** Tailwind CSS
- **Routing:** React Router v6
- **HTTP:** Axios
- **Real-time:** Socket.io Client
- **Charts:** Recharts
- **UI Components:** Heroicons

## 📋 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/change-password` - Change password

### Services
- `GET /api/services` - Get all services (with filters)
- `POST /api/services` - Create service
- `GET /api/services/:id` - Get service details
- `PUT /api/services/:id` - Update service
- `DELETE /api/services/:id` - Delete service

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/my-bookings` - Get user's bookings
- `GET /api/bookings/:id` - Get booking details
- `PUT /api/bookings/:id/status` - Update booking status
- `POST /api/bookings/:id/cancel` - Cancel booking

### Payments
- `POST /api/payments/create-order` - Create payment order
- `POST /api/payments/verify` - Verify payment
- `GET /api/payments/:bookingId` - Get payment details
- `POST /api/payments/:paymentId/refund` - Refund payment

### Reviews
- `POST /api/reviews` - Create review
- `GET /api/reviews/service/:serviceId` - Get service reviews
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

### Chat
- `POST /api/chat/send` - Send message
- `GET /api/chat/:bookingId` - Get chat messages
- `GET /api/chat` - Get conversations

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/providers/unverified` - Unverified providers
- `POST /api/admin/providers/:providerId/verify` - Verify provider
- `GET /api/admin/reports/revenue` - Revenue reports

See [API_ENDPOINTS.js](./backend/API_ENDPOINTS.js) for complete documentation.

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file:**
   ```bash
   cp .env.example .env
   ```
   
   Update the following in `.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/servicehub
   JWT_SECRET=your_secret_key
   RAZORPAY_KEY_ID=your_key
   RAZORPAY_KEY_SECRET=your_secret
   GOOGLE_MAPS_API_KEY=your_key
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password
   ```

4. **Start the server:**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file:**
   ```bash
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start the application:**
   ```bash
   npm start
   ```
   App runs on `http://localhost:3000`

## 📚 Database Models

### User
- firstName, lastName, email, phone
- password, role (user/provider/admin)
- address, location (geo-coordinates)
- avatar, preferences

### Service
- name, description, category
- basePrice, dynamicPrice, duration
- provider, availability
- rating, totalReviews, image

### Booking
- user, service, provider
- serviceDate, timeSlot, location
- price, status, paymentStatus
- notes, cancellationReason

### Review
- booking, reviewer, provider
- rating (quality, behavior, timeliness)
- title, comment, images
- helpful, unhelpful counts

### Payment
- booking, user, provider
- amount, currency, status
- paymentMethod, transactionId
- refund details

### ChatMessage
- booking, sender, receiver
- message, messageType (text/image/document)
- attachment, isRead, readAt

## 🔐 Security Features

- JWT token-based authentication
- Password hashing with bcryptjs
- Role-based access control
- CORS enabled
- Input validation
- Secure payment gateway integration
- Email verification
- Account suspension/activation

## 📦 Deployment

### Backend (Heroku/Railway)
```bash
# Push to remote
git push heroku main
```

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy build folder
```

## 🤝 Contributing

Contributions are welcome! Please follow the coding style and create pull requests.

## 📄 License

This project is open source - feel free to use it for learning and development.

## 📞 Support

For issues and questions, please create an issue in the repository.

## 🎯 Future Enhancements

- [ ] Video consultations
- [ ] Advanced analytics
- [ ] Mobile app (React Native)
- [ ] Subscription plans
- [ ] Insurance integration
- [ ] Wallet balance system
- [ ] Multi-language support
- [ ] Dark mode
- [ ] AI chatbot
- [ ] Advanced recommendations ML model

---

**Happy Coding! 🚀**

# ServiceHub - Quick Start Guide

## ⚡ 5-Minute Quick Start

### Prerequisites
- Node.js 14+ installed
- MongoDB running (local or Atlas)
- 2 terminal windows

### Step 1: Clone and Install (2 minutes)
```bash
cd backend
npm install

cd ../frontend
npm install
```

### Step 2: Configure Environment (1 minute)
**Backend:**
1. Copy `backend/.env.example` to `backend/.env`
2. Update `MONGODB_URI` (local) or `MONGODB_URI_CLOUD` (Atlas)
3. Set `JWT_SECRET` to any random string

```bash
# Quick setup with defaults
cd backend
echo "MONGODB_URI=mongodb://localhost:27017/servicehub" >> .env
echo "JWT_SECRET=your_secret_key_123" >> .env
echo "PORT=5000" >> .env
```

### Step 3: Start Servers (2 minutes)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Server running at http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
# App running at http://localhost:3000
```

✅ **Done!** Open http://localhost:3000 in your browser

---

## 🧪 Test the App (2 minutes)

### 1. Create Account
- Click "Register"
- Choose role: "Customer" or "Service Provider"
- Fill in details and register

### 2. Browse Services
- Go to "Services" page
- Filter by category or search

### 3. Make a Booking
- Click "Book Now" on a service
- Select date, time, location
- Complete booking

### 4. Test Payment (Optional)
- Use Razorpay test card: `4111 1111 1111 1111`
- Any future expiry, any 3-digit CVV

---

## 📁 Project Structure

```
ServiceHub/
├── backend/
│   ├── config/          # Database config
│   ├── controllers/      # Business logic
│   ├── models/          # Database schemas
│   ├── routes/          # API endpoints
│   ├── middleware/       # Auth, error handling
│   ├── services/        # Email, payments, etc
│   ├── server.js        # Main server
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API calls
│   │   ├── utils/       # Helpers
│   │   ├── App.js       # Main app
│   │   └── index.js
│   └── package.json
│
├── SETUP_GUIDE.md       # Detailed setup
└── README.md            # Full documentation
```

---

## 🔑 Default Admin Account

Create with these credentials during registration:
- **Email:** admin@servicehub.com
- **Password:** Admin@123
- **Role:** Admin

---

## 📱 API Base URL

The frontend automatically calls `http://localhost:5000/api`

If backend is on different port, update in `/frontend/src/utils/axiosConfig.js`

---

## 🐛 Common Issues & Fixes

### "Cannot connect to MongoDB"
```bash
# Ensure MongoDB is running
# macOS/Linux: brew services start mongodb-community
# Windows: net start MongoDB
# Or use MongoDB Atlas (cloud)
```

### "Port 5000 already in use"
```bash
# Change port in .env file
PORT=5001
```

### "CORS error"
- Ensure `FRONTEND_URL` in backend `.env` matches frontend URL
- Clear browser cache

### "Payment not working"
- Get Razorpay test keys from https://razorpay.com
- Use test card: `4111 1111 1111 1111`

---

## 🚀 Next Steps

1. **Add Real Services**
   - Create provider account
   - Add services from provider dashboard

2. **Send Emails**
   - Get Gmail app password
   - Add to `.env` SMTP settings

3. **Deploy**
   - Deploy backend to Heroku/Railway
   - Deploy frontend to Vercel/Netlify
   - Update API URL in frontend

4. **Add Features**
   - Enable chat (Socket.io ready)
   - Add reviews system
   - Implement admin dashboard

---

## 📞 Need Help?

- **Setup Issues?** Check `SETUP_GUIDE.md`
- **Code Questions?** Read `README.md`
- **API Documentation?** See `backend/API_ENDPOINTS.js`
- **Error Details?** Check browser/server logs

---

## 💡 Pro Tips

- Use test cards for payment: `4111 1111 1111 1111`
- Test admin features with admin account
- Check browser console (F12) for errors
- Read server logs in terminal for backend errors

---

**You're all set! Start building! 🎉**

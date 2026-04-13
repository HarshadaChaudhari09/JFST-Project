# ServiceHub - Complete Setup Guide

## 📋 Prerequisites

Before starting, ensure you have:
- **Node.js** v14+ ([Download](https://nodejs.org/))
- **MongoDB** ([Local](https://docs.mongodb.com/manual/installation/) or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- **npm** or **yarn** (comes with Node.js)
- **Git** (for version control)

## 🔧 Environment Setup

### Backend Configuration

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file in backend directory:**
   ```bash
   touch .env  # On Windows: type nul > .env
   ```

4. **Add the following environment variables to `.env`:**
   ```
   # Server
   PORT=5000
   NODE_ENV=development

   # Database
   MONGODB_URI=mongodb://localhost:27017/servicehub
   # OR for MongoDB Atlas:
   # MONGODB_URI_CLOUD=mongodb+srv://username:password@cluster.mongodb.net/servicehub

   # JWT
   JWT_SECRET=your_super_secret_jwt_key_change_this_12345
   JWT_EXPIRE=7d
   REFRESH_TOKEN_SECRET=your_refresh_token_secret_12345
   REFRESH_TOKEN_EXPIRE=30d

   # Email (Gmail)
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password

   # Payment Gateway (Razorpay)
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret

   # Maps
   GOOGLE_MAPS_API_KEY=your_google_maps_api_key

   # Frontend
   FRONTEND_URL=http://localhost:3000

   # Admin
   ADMIN_EMAIL=admin@servicehub.com
   ```

### Frontend Configuration

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env.local` file (if needed):**
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   SKIP_PREFLIGHT_CHECK=true
   ```

## 🚀 Starting the Application

### Development Mode

**Terminal 1 - Start Backend:**
```bash
cd backend
npm run dev
```
Backend will start on: `http://localhost:5000`

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm start
```
Frontend will start on: `http://localhost:3000`

### Production Mode

**Build Frontend:**
```bash
cd frontend
npm run build
```

**Start Backend (Production):**
```bash
cd backend
NODE_ENV=production npm start
```

## 🔐 Getting API Keys

### 1. MongoDB Atlas (Free Tier Available)
- Go to [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- Create a free account
- Create a cluster
- Get connection string and add to `.env`

### 2. Razorpay (Payment Gateway)
- Register at [https://rzp.io/](https://rzp.io/)
- Get API Key and Secret from Dashboard
- Keep test mode during development
- Switch to production mode after testing

### 3. Google Maps API
- Visit [Google Cloud Console](https://console.cloud.google.com/)
- Create a new project
- Enable Maps API
- Create API Key
- Add to `.env`

### 4. Gmail Setup (Email Service)
- Enable 2-Factor Authentication on Gmail
- Generate App Password
- Use the app password in `.env`

## 📝 Initial Setup Steps

### 1. First Time Database Setup
```bash
# MongoDB local
mongod  # Start MongoDB service

# OR use MongoDB Atlas
# Update MONGODB_URI_CLOUD in .env
```

### 2. Create Admin Account
```bash
# Use the register endpoint with role='admin'
POST http://localhost:5000/api/auth/register
Body: {
  "firstName": "Admin",
  "lastName": "User",
  "email": "admin@servicehub.com",
  "password": "admin123",
  "phone": "9876543210",
  "role": "admin"
}
```

### 3. Test User Accounts
Create test accounts for different roles:

**Customer Account:**
- Email: `customer@test.com`
- Password: `Test@123`
- Role: `user`

**Provider Account:**
- Email: `provider@test.com`
- Password: `Test@123`
- Role: `provider`

## 🧪 Testing the Application

### Using Postman/Insomnia
1. Import API collection from `backend/API_ENDPOINTS.js`
2. Set up environment variables:
   - `BASE_URL`: `http://localhost:5000/api`
   - `AUTH_TOKEN`: (Get from login response)
3. Test endpoints one by one

### Frontend Testing
1. Open `http://localhost:3000`
2. Register as a new user
3. Browse services
4. Create a booking
5. Test payment flow (use Razorpay test cards)

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
```
**Solution:** 
- Ensure MongoDB is running: `mongod`
- Check MongoDB URI in `.env`
- For Atlas, whitelist your IP address

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**
```bash
# Find process using port 5000
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows

# Kill the process
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows
```

### CORS Issues
**Solution:**
- Ensure `FRONTEND_URL` matches exactly in `.env`
- Clear browser cache
- Check that backend is running

### Email Not Sending
**Solution:**
- Use Gmail App Password (not regular password)
- Enable "Less secure app access" if using regular Gmail
- Check SMTP credentials in `.env`

## 📦 Production Deployment

### Backend Deployment (Heroku/Railway)
```bash
# Build
npm run build

# Deploy
git push heroku main
```

### Frontend Deployment (Vercel/Netlify)
```bash
# Build
npm run build

# Deploy using CLI
vercel
# or connect GitHub repo to Netlify
```

### Database
Use MongoDB Atlas for production (no local database)

### Environment Variables for Production
- Use strong JWT secret (min 32 characters)
- Use production API keys
- Set `NODE_ENV=production`
- Enable HTTPS
- Set appropriate CORS origins

## 🎯 Project Initialization Checklist

- [ ] Install Node.js and npm
- [ ] Create MongoDB database (local or Atlas)
- [ ] Clone repository
- [ ] Install backend dependencies
- [ ] Configure `.env` file (backend)
- [ ] Install frontend dependencies
- [ ] Configure `.env.local` file (frontend)
- [ ] Start MongoDB service
- [ ] Start backend server
- [ ] Start frontend development server
- [ ] Test authentication (login/register)
- [ ] Test service listing
- [ ] Test booking creation
- [ ] Test payment flow
- [ ] Create admin account
- [ ] Test admin panel

## 📚 Useful Commands

### Backend
```bash
# Development
npm run dev

# Production
NODE_ENV=production npm start

# List all API routes
npm run list-routes  # (if implemented)
```

### Frontend
```bash
# Development
npm start

# Build
npm run build

# Test
npm test
```

### Database
```bash
# Connect to local MongoDB
mongosh

# Show databases
show dbs

# Use database
use servicehub

# Show collections
show collections
```

## 🔗 Useful Links

- [Node.js Documentation](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Socket.io Documentation](https://socket.io/docs/)
- [Razorpay API](https://razorpay.com/docs/api/)

## 💡 Tips & Best Practices

1. **Always use `.env` for sensitive data** - Never commit credentials
2. **Test in development before production** - Use test API keys
3. **Keep dependencies updated** - Run `npm update` periodically
4. **Use `npm audit`** - Check for security vulnerabilities
5. **Monitor logs** - Watch console for errors during development
6. **Use version control** - Commit changes regularly
7. **Test thoroughly** - Test all user flows before deployment

## 📞 Support & Help

Having issues? Check:
1. `.env` file configuration
2. MongoDB connection
3. Backend server running on port 5000
4. Frontend server running on port 3000
5. Browser console for errors
6. Terminal logs for backend errors

---

**Ready to code? Start with the development servers and have fun! 🚀**

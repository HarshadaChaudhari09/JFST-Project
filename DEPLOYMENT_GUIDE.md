# ServiceHub - Deployment Guide

## 🚀 Deploy to Production

### Prerequisites
- GitHub account (for version control)
- Heroku account (or Railway/Render)
- Vercel account (for frontend)
- MongoDB Atlas account (for cloud database)
- Razorpay production account

---

## 📁 Phase 1: Prepare Code for Deployment

### 1. Update Environment Variables

**Backend (.env):**
```bash
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/servicehub
JWT_SECRET=your_very_long_random_secret_key_min_32_chars_production
FRONTEND_URL=https://your-frontend-domain.com
RAZORPAY_KEY_ID=rzp_live_xxxxx
RAZORPAY_KEY_SECRET=xxxxx
```

**Frontend (.env.production):**
```bash
REACT_APP_API_URL=https://your-backend-domain.com/api
REACT_APP_RAZORPAY_KEY_ID=rzp_live_xxxxx
```

### 2. Add Production Dependencies

**Backend package.json:**
```json
{
  "scripts": {
    "start": "node server.js",
    "build": "npm install",
    "dev": "nodemon server.js"
  },
  "engines": {
    "node": "14.x"
  }
}
```

**Frontend package.json:**
```json
{
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "dev": "react-scripts start"
  },
  "homepage": "https://your-frontend-domain.com"
}
```

### 3. Create .gitignore Files

**Already created** - Commit to GitHub

---

## 🔧 Phase 2: Backend Deployment (Heroku)

### Step 1: Create Heroku Account
```bash
# Install Heroku CLI
brew tap heroku/brew && brew install heroku
# or
npm install -g heroku

# Login to Heroku
heroku login
```

### Step 2: Create App on Heroku
```bash
cd backend
heroku create your-app-name
```

### Step 3: Add MongoDB Atlas
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Set environment variable:
```bash
heroku config:set MONGODB_URI_CLOUD="mongodb+srv://user:pass@cluster.mongodb.net/servicehub"
```

### Step 4: Set All Environment Variables
```bash
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET="your_production_secret"
heroku config:set FRONTEND_URL="https://your-frontend.com"
heroku config:set RAZORPAY_KEY_ID="rzp_live_xxxx"
heroku config:set RAZORPAY_KEY_SECRET="xxxx"
heroku config:set SMTP_USER="your_email@gmail.com"
heroku config:set SMTP_PASS="your_app_password"
```

### Step 5: Deploy
```bash
# Add procfile
echo "web: node server.js" > Procfile

# Commit changes
git add .
git commit -m "Prepare for production deployment"

# Deploy to Heroku
git push heroku main
# or master
git push heroku master

# Check logs
heroku logs --tail
```

### Verify Deployment
```bash
# Test API
curl https://your-app-name.herokuapp.com/api/auth/me

# Open app
heroku open
```

---

## 🎨 Phase 3: Frontend Deployment (Vercel)

### Step 1: Create Vercel Account
- Go to https://vercel.com
- Sign up with GitHub

### Step 2: Connect GitHub Repository
1. Push frontend code to GitHub
2. In Vercel, click "New Project"
3. Select your repo
4. Configure build:
   - **Framework Preset:** Create React App
   - **Build Command:** `npm run build`
   - **Output Directory:** `build`

### Step 3: Set Environment Variables
In Vercel dashboard → Settings → Environment Variables:
```
REACT_APP_API_URL = https://your-backend.herokuapp.com/api
REACT_APP_RAZORPAY_KEY_ID = rzp_live_xxxxx
```

### Step 4: Deploy
```bash
# Commit to GitHub
git push origin main

# Vercel auto-deploys on push
# Check dashboard for deployment status
```

### Verify Deployment
- Frontend live at: `https://your-frontend.vercel.app`
- Test registration and login

---

## 🌐 Alternative: Deploy Backend to Railway.app

### Step 1: Create Railway Account
- Go to https://railway.app
- Sign up with GitHub

### Step 2: Create New Project
1. Click "New Project"
2. Select "GitHub Repo"
3. Select your backend repo
4. Add MongoDB plugin

### Step 3: Set Environment Variables
- `NODE_ENV`: production
- `JWT_SECRET`: (your secret)
- All other env vars

### Step 4: Deploy
- Railway auto-deploys from GitHub
- Get domain URL: `https://servicehub-production.railway.app`

---

## 🗄️ MongoDB Atlas Setup (Required for Production)

### Step 1: Create Account
- Go to https://www.mongodb.com/cloud/atlas
- Sign up free

### Step 2: Create Cluster
1. Click "Create Deployment"
2. Select "M0 Shared" (free tier)
3. Choose region (closest to you)
4. Create cluster

### Step 3: Get Connection String
1. Click "Connect"
2. Choose "Drivers"
3. Copy connection string
4. Replace `<username>` and `<password>`
5. Add to backend `.env`:
```
MONGODB_URI_CLOUD=mongodb+srv://user:password@cluster.mongodb.net/servicehub
```

### Step 4: Whitelist IPs
- Add `0.0.0.0/0` to allow all IPs (or specific IPs)
- Settings → Network Access

---

## 💳 Razorpay Production Setup

### Step 1: Get Production Keys
1. Go to https://dashboard.razorpay.com
2. Account settings → API Keys
3. Switch to "Live" tab
4. Copy Key ID and Secret

### Step 2: Add to Production
```bash
# Backend
heroku config:set RAZORPAY_KEY_ID="rzp_live_xxxxx"
heroku config:set RAZORPAY_KEY_SECRET="xxxxx"
```

### Step 3: Test with Real Cards
- Use actual test cards for testing
- Settlement to bank account configured in dashboard

---

## 📧 Email Setup (Gmail)

### Step 1: Enable Gmail App Password
1. Go to https://myaccount.google.com/
2. Security → App passwords
3. Select Mail and Windows Computer
4. Generate password (16 characters)

### Step 2: Add to Production
```bash
heroku config:set SMTP_USER="your_email@gmail.com"
heroku config:set SMTP_PASS="your_16_char_password"
```

---

## 🔍 Domain Setup

### Connect Custom Domain to Heroku
```bash
# Add domain
heroku domains:add www.servicehub.com

# Add to DNS provider (GoDaddy, Namecheap, etc.)
# CNAME record pointing to your-app.herokuapp.com
```

### Connect Custom Domain to Vercel
1. Vercel Dashboard → Settings → Domains
2. Add your domain
3. Update DNS records (Vercel shows instructions)

---

## 📊 Monitoring & Maintenance

### Backend Monitoring

**Heroku Logs:**
```bash
heroku logs --tail
heroku logs --tail -n 100
```

**Error Tracking:**
- Add Sentry integration
- Monitor error rates and performance

**Performance:**
- Monitor response times
- Check database query performance
- Optimize slow endpoints

### Database Maintenance

**MongoDB Atlas:**
- Monitor storage usage
- Set up automated backups
- Review slow queries
- Upgrade cluster if needed

---

## 🔐 Security Checklist

Before going live:

- [ ] All sensitive keys in environment variables
- [ ] HTTPS enabled on backend
- [ ] CORS properly configured
- [ ] JWT secret is long and random (32+ chars)
- [ ] Password hashing enabled (bcryptjs)
- [ ] Rate limiting configured
- [ ] Input validation on all endpoints
- [ ] SQL injection prevention (using Mongoose)
- [ ] XSS protection enabled
- [ ] CSRF tokens where needed
- [ ] File uploads validated
- [ ] PII not logged

---

## 📈 Post-Deployment

### 1. Test All Features
```bash
# Test critical flows
- User registration and login
- Service creation and viewing
- Booking workflow
- Payment processing
- Review submission
- Chat functionality
- Admin operations
```

### 2. Set Up Monitoring
```bash
# Monitor uptime
- Use UptimeRobot.com for alerts
- Set up dashboard metrics
- Configure error notifications
```

### 3. Backup Database
```bash
# MongoDB Atlas auto-backups
# Or set up manual backups
mongodump --uri="your_connection_string"
```

### 4. Create Admin Account
```bash
# Login to production
# Create admin account through UI
# Set permissions
```

---

## 🚨 Troubleshooting Production Issues

### Backend Not Starting
```bash
# Check logs
heroku logs --tail

# Check config vars
heroku config

# Restart app
heroku restart
```

### Database Connection Failed
```bash
# Verify connection string
# Check MongoDB Atlas whitelist
# Verify credentials
```

### Frontend Not Loading
```bash
# Check Vercel deployment logs
# Verify build succeeded
# Check environment variables
# Clear browser cache
```

### CORS Errors
```bash
# Update FRONTEND_URL in backend
heroku config:set FRONTEND_URL="https://your-domain.com"
# Restart app
heroku restart
```

---

## 📱 Mobile App Ready

The backend API is ready for mobile apps:
- All endpoints documented
- JSON responses optimized
- Authentication ready
- Error handling consistent

### Add to Firebase (Optional)
```bash
# For push notifications
firebase init
firebase deploy
```

---

## 💰 Estimated Monthly Costs

| Service | Free Tier | Paid | Notes |
|---------|-----------|------|-------|
| Backend (Heroku) | $7 | $25+ | Auto-sleep on free, $7 hobby tier |
| Database (MongoDB Atlas) | ✅ | $57+ | 512MB free tier |
| Frontend (Vercel) | ✅ | $20+ | Free for personal projects |
| Email (Gmail) | ✅ | - | 1000/day free limit |
| Payment (Razorpay) | - | 2% | Per transaction fee |
| **Total** | **Free** | **$52+** | Can start free! |

---

## 🎯 Scaling Tips

### When to Upgrade

1. **Database:** Switch from M0 to M2 when storage > 400MB
2. **Backend:** Upgrade Heroku dyno when CPU > 80%
3. **Frontend:** No scaling needed (CDN handled by Vercel)

### Optimization

```javascript
// Backend
- Add Redis cache for frequently accessed data
- Implement database indexing (already done)
- Use CDN for static assets

// Frontend
- Enable service workers for offline access
- Implement image lazy loading
- Code splitting with React.lazy()
```

---

## 📚 Additional Resources

- Heroku Guide: https://devcenter.heroku.com/
- Vercel Docs: https://vercel.com/docs
- MongoDB Atlas: https://docs.atlas.mongodb.com/
- Razorpay Docs: https://razorpay.com/docs/

---

## ✅ Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Environment variables documented
- [ ] Backend deployed to Heroku/Railway
- [ ] Frontend deployed to Vercel
- [ ] MongoDB Atlas configured
- [ ] Razorpay production keys added
- [ ] Email service configured
- [ ] Custom domain configured
- [ ] SSL/HTTPS enabled
- [ ] All endpoints tested
- [ ] Error monitoring set up
- [ ] Database backups configured
- [ ] Performance optimized
- [ ] Security checklist completed

---

## 🎉 You're Live!

Your ServiceHub application is now available to the world!

**Frontend:** https://your-frontend.vercel.app
**Backend:** https://your-backend.herokuapp.com
**Admin Panel:** https://your-frontend.vercel.app/admin

---

**Keep monitoring, keep improving! 🚀**

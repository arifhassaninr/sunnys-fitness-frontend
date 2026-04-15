# Sunny's Fitness — Website

## Tech Stack
- **Frontend:** Next.js 16.2 + TypeScript + Tailwind CSS
- **Deploy:** Vercel (free)
- **APIs:** CalorieNinjas (free tier)

## Pages
| Route | Page |
|-------|------|
| `/` | Home |
| `/services` | Services |
| `/membership` | Membership Plans |
| `/trainers` | Our Trainers |
| `/gallery` | Gallery |
| `/contact` | Contact Us |
| `/tools/bmi` | BMI Calculator |
| `/tools/calories` | Calorie Tracker |

## Setup & Deploy

### 1. Install
```bash
npm install
npm run dev
```

### 2. Environment Variables
Create `.env.local`:
```
CALORIE_NINJAS_API_KEY=your_key_here
```
Get free API key from: https://calorieninjas.com/api

### 3. Deploy to Vercel
```bash
# Push to GitHub first
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/sunnys-fitness.git
git push -u origin main

# Then connect to Vercel
# Go to vercel.com → New Project → Import from GitHub
# Add env: CALORIE_NINJAS_API_KEY
```

## Performance
- ✅ Static pages (fast load)
- ✅ No heavy libraries  
- ✅ Google Fonts optimized
- ✅ WhatsApp float button
- ✅ Mobile responsive
- ✅ SEO optimized

## Contact Info in Code
- Phone: 09054551360
- WhatsApp: +919054551360
- Address: 5th Floor, Sumbridhi Garden, Saraidhela, Dhanbad-828127
- Instagram: @sunnysfitnessdhanbad

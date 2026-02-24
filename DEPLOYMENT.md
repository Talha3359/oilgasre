# Deployment Guide - OilGasRE

Complete guide for deploying OilGasRE to production.

## 📋 Pre-Deployment Checklist

- [ ] All features tested locally
- [ ] Build completes without errors (`npm run build`)
- [ ] Environment variables configured
- [ ] Database backup strategy in place
- [ ] SSL certificate ready
- [ ] Domain name configured
- [ ] Analytics set up (optional)
- [ ] Error tracking configured (optional)

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

**Pros**: Zero-config, automatic SSL, edge network, serverless
**Cons**: Database needs external hosting

#### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/oilgasre.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel auto-detects Next.js

3. **Configure Environment Variables**
   In Vercel dashboard, add:
   ```
   NEXTAUTH_URL=https://yourdomain.com
   NEXTAUTH_SECRET=your-production-secret-here
   DATABASE_PATH=/tmp/database.sqlite
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your site is live!

#### Database for Vercel

Since Vercel is serverless, you need an external database:

**Option A: Turso (SQLite in the cloud)**
```bash
npm install @libsql/client
```

**Option B: PlanetScale (MySQL)**
```bash
npm install @planetscale/database
```

**Option C: Supabase (PostgreSQL)**
```bash
npm install @supabase/supabase-js
```

### Option 2: Netlify

**Pros**: Simple deployment, good CI/CD
**Cons**: Edge functions needed for API routes

#### Steps:

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build your site**
   ```bash
   npm run build
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```

4. **Configure Environment**
   Add environment variables in Netlify dashboard

### Option 3: Railway

**Pros**: Full server, built-in database support
**Cons**: Paid service

#### Steps:

1. Go to [railway.app](https://railway.app)
2. Click "Start a New Project"
3. Select "Deploy from GitHub"
4. Connect your repository
5. Railway auto-deploys

### Option 4: DigitalOcean App Platform

**Pros**: Full control, affordable
**Cons**: Requires more configuration

#### Steps:

1. Create account at [DigitalOcean](https://www.digitalocean.com)
2. Click "Create" → "Apps"
3. Connect GitHub repository
4. Configure build settings:
   - Build Command: `npm run build`
   - Run Command: `npm start`
5. Add environment variables
6. Deploy

### Option 5: Self-Hosted VPS

**Pros**: Full control, can use SQLite
**Cons**: Requires server management

#### Prerequisites:
- Ubuntu 22.04 server
- Node.js 18+
- Nginx
- PM2 for process management

#### Steps:

1. **SSH into server**
   ```bash
   ssh root@your-server-ip
   ```

2. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Install PM2**
   ```bash
   npm install -g pm2
   ```

4. **Clone repository**
   ```bash
   cd /var/www
   git clone https://github.com/yourusername/oilgasre.git
   cd oilgasre
   ```

5. **Install dependencies**
   ```bash
   npm install
   ```

6. **Configure environment**
   ```bash
   nano .env.local
   ```
   Add production values

7. **Build application**
   ```bash
   npm run build
   ```

8. **Start with PM2**
   ```bash
   pm2 start npm --name "oilgasre" -- start
   pm2 save
   pm2 startup
   ```

9. **Configure Nginx**
   ```bash
   sudo nano /etc/nginx/sites-available/oilgasre
   ```

   Add:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

10. **Enable site**
    ```bash
    sudo ln -s /etc/nginx/sites-available/oilgasre /etc/nginx/sites-enabled/
    sudo nginx -t
    sudo systemctl restart nginx
    ```

11. **Setup SSL with Let's Encrypt**
    ```bash
    sudo apt install certbot python3-certbot-nginx
    sudo certbot --nginx -d yourdomain.com
    ```

## 🔐 Security Best Practices

### 1. Environment Variables

Never commit `.env.local` to git. Use strong secrets:

```bash
# Generate a secure NEXTAUTH_SECRET
openssl rand -base64 32
```

### 2. Database Security

- Use strong passwords
- Enable SSL connections
- Regular backups
- Limit database access by IP

### 3. Content Security Policy

Add to `next.config.ts`:

```typescript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};
```

### 4. Rate Limiting

Install rate limiting for API routes:

```bash
npm install @upstash/ratelimit @upstash/redis
```

## 📊 Monitoring & Analytics

### 1. Error Tracking - Sentry

```bash
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs
```

### 2. Analytics - Google Analytics

Add to `app/layout.tsx`:

```typescript
import Script from 'next/script';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
```

### 3. Uptime Monitoring

Use services like:
- [UptimeRobot](https://uptimerobot.com)
- [Pingdom](https://www.pingdom.com)
- [StatusCake](https://www.statuscake.com)

## 🚦 Performance Optimization

### 1. Image Optimization

Images are already optimized with `next/image`. For production:

```typescript
// next.config.ts
const nextConfig = {
  images: {
    domains: ['images.unsplash.com', 'yourdomain.com'],
    formats: ['image/avif', 'image/webp'],
  },
};
```

### 2. Caching Strategy

Add to API routes:

```typescript
export const dynamic = 'force-static';
export const revalidate = 3600; // 1 hour
```

### 3. Bundle Analysis

```bash
npm install @next/bundle-analyzer
```

Update `next.config.ts`:

```typescript
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer(nextConfig);
```

Run analysis:
```bash
ANALYZE=true npm run build
```

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm test
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 💾 Backup Strategy

### Database Backups

Create a cron job for daily backups:

```bash
#!/bin/bash
# backup-db.sh

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/var/backups/oilgasre"
DB_PATH="/var/www/oilgasre/data/database.sqlite"

mkdir -p $BACKUP_DIR
cp $DB_PATH "$BACKUP_DIR/database_$DATE.sqlite"

# Keep only last 30 days
find $BACKUP_DIR -name "database_*.sqlite" -mtime +30 -delete
```

Add to crontab:
```bash
0 2 * * * /usr/local/bin/backup-db.sh
```

## 📧 Email Configuration

For password reset and notifications, configure email:

### Using SendGrid

```bash
npm install @sendgrid/mail
```

```typescript
// lib/email.ts
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

export async function sendEmail(to: string, subject: string, html: string) {
  await sgMail.send({
    to,
    from: 'noreply@oilgasre.com',
    subject,
    html,
  });
}
```

## 🎯 Post-Deployment

1. **Test all functionality**
   - User registration
   - Login/logout
   - Article browsing
   - Protected routes
   - API endpoints

2. **Check performance**
   - Run Lighthouse audit
   - Test page load times
   - Monitor Core Web Vitals

3. **Monitor errors**
   - Check Sentry for errors
   - Review server logs
   - Monitor API response times

4. **SEO verification**
   - Submit sitemap to Google Search Console
   - Verify robots.txt
   - Check meta tags
   - Test social sharing

## 🆘 Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Database Connection Issues

```bash
# Check permissions
chmod 755 data/
chmod 644 data/database.sqlite
```

### Environment Variables Not Working

```bash
# Verify dotenv is loading
console.log('NEXTAUTH_SECRET:', process.env.NEXTAUTH_SECRET ? 'Set' : 'Not set');
```

## 📞 Support

For deployment issues:
- Check Next.js docs: https://nextjs.org/docs/deployment
- Vercel support: https://vercel.com/support
- Community: https://github.com/vercel/next.js/discussions

---

**Ready to deploy?** Choose your platform and follow the steps above!

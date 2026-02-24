# OilGasRE - Energy Intelligence Platform

A modern Next.js-based energy news and analytics platform covering Oil, Gas, and Renewable Energy markets.

## 🚀 Features

### Core Functionality
- **Energy News & Analysis**: Comprehensive coverage across oil, gas, and renewable energy sectors
- **Market Data Visualization**: Real-time market snapshots and trend charts (mock data)
- **Category Pages**: Dedicated sections for Oil & Gas, Renewable Energy, Markets, Technology, Policy, and Insights
- **Article System**: Full-featured article pages with related content
- **User Authentication**: SQLite-based authentication system with NextAuth
- **User Dashboard**: Personalized dashboard with saved articles and market watchlists
- **Pricing Plans**: Three-tier pricing structure (Free, Energy Pro, Enterprise)

### Technical Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth with Credentials provider
- **Database**: SQLite (better-sqlite3)
- **Charts**: Chart.js & Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📁 Project Structure

```
oilgasre/
├── app/                          # Next.js App Router
│   ├── (pages)/
│   │   ├── page.tsx             # Home page
│   │   ├── oil-gas/             # Oil & Gas category
│   │   ├── renewable-energy/    # Renewable Energy category
│   │   ├── markets/             # Markets category
│   │   ├── technology/          # Technology category
│   │   ├── policy/              # Policy category
│   │   ├── insights/            # Insights category
│   │   ├── article/[slug]/      # Article detail pages
│   │   ├── pricing/             # Pricing plans
│   │   ├── about/               # About page
│   │   └── contact/             # Contact page
│   ├── auth/
│   │   ├── login/               # Login page
│   │   ├── signup/              # Sign up page
│   │   └── forgot-password/     # Password reset
│   ├── dashboard/               # Protected user dashboard
│   ├── api/
│   │   ├── auth/                # NextAuth & signup routes
│   │   └── saved-articles/      # Saved articles API
│   ├── layout.tsx               # Root layout with Navbar/Footer
│   ├── globals.css              # Global styles
│   ├── sitemap.ts               # SEO sitemap
│   ├── robots.ts                # SEO robots.txt
│   └── opengraph-image.tsx      # OG image generator
├── components/                   # Reusable components
│   ├── Navbar.tsx               # Global navigation
│   ├── Footer.tsx               # Global footer
│   ├── ArticleCard.tsx          # Article card component
│   └── MarketSnapshotCard.tsx   # Market data card
├── lib/                          # Utilities & data
│   ├── db.ts                    # SQLite database setup
│   ├── utils.ts                 # Helper functions
│   ├── data.ts                  # Mock article data
│   └── mock-data.ts             # Mock market data
├── types/                        # TypeScript definitions
│   └── index.ts                 # Type definitions
└── data/                         # SQLite database (gitignored)
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation Steps

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Edit `.env.local` and update:
   ```
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-here
   DATABASE_PATH=./data/database.sqlite
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open browser**:
   Navigate to `http://localhost:3000`

## 📊 Mock Data

All data in the application is **mocked** and for demonstration purposes only:

- **Articles**: 10 sample articles across different categories
- **Market Data**: Simulated commodity prices and trends
- **Charts**: Static/randomized data for visualization
- **User Data**: SQLite database for authentication only

⚠️ **No real APIs, no live data feeds, no payment processing**

## 🔐 Authentication

The platform uses NextAuth with SQLite:

- **Sign Up**: Create account with email/password
- **Login**: Authenticate with credentials
- **Protected Routes**: Dashboard requires authentication
- **Session Management**: JWT-based sessions (30-day expiration)

### Test User Creation

Sign up through the UI at `/signup` or create users directly in SQLite.

## 🎨 Design Features

- **Gradient Branding**: Blue (traditional energy) to Green (renewable energy)
- **Responsive Design**: Mobile-first, fully responsive layout
- **Professional UI**: Clean, editorial-style design
- **Dark Accents**: Energy industry professional aesthetic
- **Interactive Elements**: Hover effects, transitions, animations

## 📄 Page Overview

### Public Pages
- **Home** (`/`): Featured articles, market snapshots, category grid
- **Category Pages**: Dedicated pages for each energy sector
- **Article Pages**: Full article view with related content
- **Pricing**: Three-tier pricing plans with comparison
- **About**: Company mission and values
- **Contact**: Contact form (UI-only)

### Authentication Pages
- **Login**: User authentication
- **Sign Up**: New user registration
- **Forgot Password**: Password reset flow (UI-only)

### Protected Pages
- **Dashboard**: User dashboard with saved articles and watchlist
- **Profile**: User profile management (planned)
- **Settings**: User settings (planned)

## 🌐 SEO Optimization

- ✅ Meta tags for all pages
- ✅ OpenGraph tags for social sharing
- ✅ Dynamic sitemap generation
- ✅ Robots.txt configuration
- ✅ Semantic HTML structure
- ✅ Image optimization with next/image
- ✅ Performance optimizations

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

## 🔧 Configuration

### Tailwind Theme
Custom colors defined in `tailwind.config.ts`:
- Primary: Blue gradient (traditional energy)
- Secondary: Green gradient (renewable energy)
- Energy theme colors for different sectors

### Database Schema
SQLite tables:
- `users`: User authentication
- `saved_articles`: User's saved articles

## 📝 License

This project is for demonstration purposes. All mock data and content are fictional.

## 🤝 Contributing

This is a demonstration project. For a production deployment:

1. Replace mock data with real API integrations
2. Implement actual email verification
3. Add payment processing for subscriptions
4. Connect to real commodity data feeds
5. Implement proper analytics tracking

## 📧 Support

For questions or support, contact: info@oilgasre.com

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**

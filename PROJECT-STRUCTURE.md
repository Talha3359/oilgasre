# Project Structure - OilGasRE

Complete file and folder structure of the OilGasRE platform.

## 📁 Directory Tree

```
d:\batch 3\oilgasre/
│
├── 📁 app/                                    # Next.js App Router
│   ├── 📁 api/                               # API Routes
│   │   ├── 📁 auth/                          
│   │   │   ├── 📁 [...nextauth]/             
│   │   │   │   └── route.ts                  # NextAuth configuration
│   │   │   └── 📁 signup/
│   │   │       └── route.ts                  # User registration API
│   │   └── 📁 saved-articles/
│   │       └── route.ts                      # Save/unsave articles API
│   │
│   ├── 📁 article/                           
│   │   └── 📁 [slug]/
│   │       └── page.tsx                      # Dynamic article detail pages
│   │
│   ├── 📁 dashboard/                         
│   │   ├── page.tsx                          # Main dashboard (protected)
│   │   └── DashboardClient.tsx               # Client component for dashboard
│   │
│   ├── 📄 page.tsx                           # Home page
│   ├── 📄 layout.tsx                         # Root layout (Navbar/Footer)
│   ├── 📄 globals.css                        # Global styles & Tailwind
│   ├── 📄 sitemap.ts                         # SEO sitemap generator
│   ├── 📄 robots.ts                          # Robots.txt configuration
│   ├── 📄 opengraph-image.tsx                # OG image generator
│   │
│   ├── 📁 oil-gas/
│   │   └── page.tsx                          # Oil & Gas category page
│   ├── 📁 renewable-energy/
│   │   └── page.tsx                          # Renewable Energy page
│   ├── 📁 markets/
│   │   └── page.tsx                          # Markets page
│   ├── 📁 technology/
│   │   └── page.tsx                          # Technology page
│   ├── 📁 policy/
│   │   └── page.tsx                          # Policy page
│   ├── 📁 insights/
│   │   └── page.tsx                          # Insights page
│   ├── 📁 pricing/
│   │   └── page.tsx                          # Pricing plans page
│   ├── 📁 about/
│   │   └── page.tsx                          # About page
│   ├── 📁 contact/
│   │   └── page.tsx                          # Contact page
│   ├── 📁 login/
│   │   └── page.tsx                          # Login page
│   ├── 📁 signup/
│   │   └── page.tsx                          # Sign up page
│   └── 📁 forgot-password/
│       └── page.tsx                          # Password reset page
│
├── 📁 components/                            # Reusable Components
│   ├── Navbar.tsx                            # Global navigation bar
│   ├── Footer.tsx                            # Global footer
│   ├── ArticleCard.tsx                       # Article card component
│   └── MarketSnapshotCard.tsx                # Market data card
│
├── 📁 lib/                                   # Utilities & Data
│   ├── db.ts                                 # SQLite database setup
│   ├── utils.ts                              # Helper functions (cn, formatDate, etc.)
│   ├── data.ts                               # Mock articles & categories
│   └── mock-data.ts                          # Mock market data & charts
│
├── 📁 types/                                 # TypeScript Definitions
│   ├── index.ts                              # Main type definitions
│   └── next-auth.d.ts                        # NextAuth type extensions
│
├── 📁 data/                                  # Database Files (gitignored)
│   └── database.sqlite                       # SQLite database (auto-created)
│
├── 📁 public/                                # Static Assets (optional)
│   └── (images, icons, etc.)
│
├── 📄 package.json                           # Dependencies & scripts
├── 📄 package-lock.json                      # Dependency lock file
├── 📄 tsconfig.json                          # TypeScript configuration
├── 📄 tsconfig.build.json                    # Build TypeScript config
├── 📄 next.config.ts                         # Next.js configuration
├── 📄 tailwind.config.ts                     # Tailwind CSS configuration
├── 📄 postcss.config.mjs                     # PostCSS configuration
├── 📄 .eslintrc.js                           # ESLint configuration
├── 📄 .gitignore                             # Git ignore rules
├── 📄 .env.local                             # Environment variables
├── 📄 README.md                              # Main documentation
└── 📄 QUICKSTART.md                          # Quick start guide

```

## 📊 File Count Summary

- **Total TypeScript/TSX files**: ~35
- **Total Components**: 4
- **Total Pages**: 15+
- **Total API Routes**: 3
- **Total Libraries**: 4
- **Configuration Files**: 8

## 🎯 Key File Purposes

### App Router Pages
| File | Purpose | Type |
|------|---------|------|
| `app/page.tsx` | Homepage with featured articles | Public |
| `app/layout.tsx` | Root layout with Navbar/Footer | Layout |
| `app/article/[slug]/page.tsx` | Dynamic article pages | Public |
| `app/dashboard/page.tsx` | User dashboard | Protected |
| `app/login/page.tsx` | User login | Auth |
| `app/signup/page.tsx` | User registration | Auth |
| `app/pricing/page.tsx` | Pricing plans | Public |

### API Routes
| File | Purpose | Method |
|------|---------|--------|
| `api/auth/[...nextauth]/route.ts` | NextAuth handler | GET, POST |
| `api/auth/signup/route.ts` | User registration | POST |
| `api/saved-articles/route.ts` | Save/remove articles | GET, POST, DELETE |

### Core Libraries
| File | Purpose |
|------|---------|
| `lib/db.ts` | SQLite database connection & schema |
| `lib/utils.ts` | Utility functions (className merge, date formatting) |
| `lib/data.ts` | Mock article data & getters |
| `lib/mock-data.ts` | Mock market data, charts, pricing |

### Components
| Component | Purpose |
|-----------|---------|
| `Navbar.tsx` | Responsive navigation with mobile menu |
| `Footer.tsx` | Site footer with links & newsletter |
| `ArticleCard.tsx` | Reusable article card |
| `MarketSnapshotCard.tsx` | Market data display card |

### Configuration
| File | Purpose |
|------|---------|
| `tsconfig.json` | TypeScript compiler options |
| `tailwind.config.ts` | Tailwind theme & colors |
| `next.config.ts` | Next.js configuration |
| `.env.local` | Environment variables |

## 🗃️ Database Schema

### SQLite Tables

**users**
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  name TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

**saved_articles**
```sql
CREATE TABLE saved_articles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  article_slug TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE(user_id, article_slug)
);
```

## 🎨 Styling Structure

- **Global Styles**: `app/globals.css`
- **Tailwind Config**: `tailwind.config.ts`
- **Custom Colors**: Energy-themed gradient (blue → green)
- **Typography**: Inter font family
- **Responsive**: Mobile-first breakpoints

## 🔒 Authentication Flow

1. User registers → `api/auth/signup/route.ts`
2. Password hashed → bcryptjs
3. User stored → SQLite database
4. User logs in → NextAuth credentials provider
5. Session created → JWT token
6. Protected routes → getServerSession check

## 📝 Notes

- All article data is mocked in `lib/data.ts`
- Market data is randomized in `lib/mock-data.ts`
- No external APIs are used
- Database auto-creates on first run
- Images use Unsplash placeholder URLs

---

**Last Updated**: February 2026

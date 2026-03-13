# JobBoard — Production MERN Stack Platform

## Quick Start

### Prerequisites
- Node.js 20+
- MongoDB 7+ (running locally or in a container)

### Backend
```bash
cd server
cp .env.example .env   # Edit with your values
npm install
npm run dev
```

### Frontend
```bash
cd client
npm install
npm run dev
```

The API runs on `http://localhost:5000` and the client on `http://localhost:5173`.

---

## Architecture Decisions

### Why this structure?

**Layered Backend (Controller → Service → Model):** Controllers handle HTTP concerns (request/response), services contain business logic, models define data shape. This separation means you can unit-test services without HTTP, swap out controllers for GraphQL later, or reuse services in background jobs.

**JWT Access + Refresh Token Pattern:** Short-lived access tokens (15min) reduce window of compromise. Refresh tokens in httpOnly cookies prevent XSS theft. The axios interceptor handles silent refresh transparently — the user never sees token expiration.

**References over Embedding:** Applications, Bookmarks, and Jobs reference Users via ObjectId rather than embedding. This is correct for data that's queried independently, updated independently, and could grow unboundedly. A user's applications list could grow to thousands — embedding would bloat the User document past MongoDB's 16MB limit.

**Text Index Weights:** The Job text index weights title (10), tags (5), company name (3), and description (1). This means searching "React Developer" ranks a job titled "React Developer" above one that merely mentions React in the description body.

**Code Splitting via React.lazy:** Every page is lazy-loaded. The initial bundle only contains Layout, AuthContext, and the router. This means the Home page loads in ~50KB of JS, and Dashboard code is never downloaded by anonymous visitors.

### SEO Strategy

Since this is a React SPA, SEO requires special attention:

1. **react-helmet-async** — Sets `<title>`, `<meta>`, Open Graph, and Twitter Card tags per page. These are picked up by social media crawlers.
2. **Structured Data** — `JobPostingSchema` outputs schema.org/JobPosting JSON-LD on every job detail page. Google Jobs uses this for rich results.
3. **Dynamic Sitemap** — `/api/v1/sitemap.xml` generates a sitemap from all active jobs, updated on every request.
4. **SEO-friendly URLs** — Jobs use slugs (`/jobs/senior-react-developer-at-acme`) not IDs.
5. **Canonical Tags** — Every page sets its canonical URL to prevent duplicate content.
6. **robots.txt** — Blocks crawler access to authenticated pages (dashboard, profile).

**For production:** Add a prerender service (prerender.io or rendertron) as Express middleware to serve fully rendered HTML to crawlers. This closes the gap between SPA and SSR without migrating to Next.js.

---

## API Routes

| Method | Route | Auth | Role | Description |
|--------|-------|------|------|-------------|
| POST | `/api/v1/auth/register` | No | — | Register |
| POST | `/api/v1/auth/login` | No | — | Login |
| POST | `/api/v1/auth/refresh` | No | — | Refresh token |
| POST | `/api/v1/auth/logout` | Yes | — | Logout |
| GET | `/api/v1/auth/me` | Yes | — | Current user |
| GET | `/api/v1/users/profile` | Yes | — | Get profile |
| PUT | `/api/v1/users/profile` | Yes | — | Update profile |
| PUT | `/api/v1/users/password` | Yes | — | Change password |
| GET | `/api/v1/jobs` | No | — | List jobs (paginated, filterable) |
| GET | `/api/v1/jobs/:slug` | No | — | Job details |
| GET | `/api/v1/jobs/:slug/related` | No | — | Related jobs |
| POST | `/api/v1/jobs` | Yes | Employer | Create job |
| GET | `/api/v1/jobs/employer/my-jobs` | Yes | Employer | My listings |
| PUT | `/api/v1/jobs/:id` | Yes | Employer | Update job |
| DELETE | `/api/v1/jobs/:id` | Yes | Employer | Delete job |
| POST | `/api/v1/applications/:jobId/apply` | Yes | Jobseeker | Apply |
| GET | `/api/v1/applications/my` | Yes | Jobseeker | My applications |
| GET | `/api/v1/applications/job/:jobId` | Yes | Employer | Job applicants |
| PATCH | `/api/v1/applications/:id/status` | Yes | Employer | Update status |
| POST | `/api/v1/bookmarks/:jobId` | Yes | — | Toggle bookmark |
| GET | `/api/v1/bookmarks` | Yes | — | My bookmarks |
| GET | `/api/v1/bookmarks/:jobId/check` | Yes | — | Check if bookmarked |
| GET | `/api/v1/admin/stats` | Yes | Admin | Dashboard stats |
| GET | `/api/v1/admin/users` | Yes | Admin | List users |
| PATCH | `/api/v1/admin/users/:id/status` | Yes | Admin | Activate/deactivate |
| DELETE | `/api/v1/admin/users/:id` | Yes | Admin | Delete user |
| GET | `/api/v1/admin/jobs` | Yes | Admin | All jobs |
| PATCH | `/api/v1/admin/jobs/:id/moderate` | Yes | Admin | Moderate job |
| GET | `/api/v1/sitemap.xml` | No | — | Dynamic sitemap |
| GET | `/api/v1/health` | No | — | Health check |

---

## Database Indexes

```
Users:    { email: 1 }, { role: 1, isActive: 1 }, { 'profile.skills': 1 }
Jobs:     text({ title:10, tags:5, 'company.name':3, description:1 })
          { status:1, createdAt:-1 }, { status:1, type:1, createdAt:-1 }
          { status:1, 'location.country':1 }, { tags:1, status:1 }
          { slug:1 }, { featured:1, status:1, createdAt:-1 }
Applications: { job:1, applicant:1 } (unique), { applicant:1, createdAt:-1 }
              { employer:1, status:1 }, { job:1, status:1 }
Bookmarks:    { user:1, job:1 } (unique), { user:1, createdAt:-1 }
Categories:   { slug:1 }, { isActive:1, jobCount:-1 }
```

---

## Environment Variables

```env
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb://mongo:27017/jobboard
JWT_SECRET=<generate-with-openssl-rand-hex-64>
JWT_EXPIRE=15m
JWT_REFRESH_SECRET=<generate-with-openssl-rand-hex-64>
JWT_REFRESH_EXPIRE=7d
CLIENT_URL=https://yourdomain.com
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
LOG_LEVEL=info
```

Client `.env`:
```env
VITE_API_URL=https://yourdomain.com/api/v1
VITE_SITE_URL=https://yourdomain.com
```

---

## Deployment (without Docker)

### Option A: VPS (Ubuntu)

1. **Install Node 20, MongoDB 7, Nginx, PM2**
2. **Build frontend:** `cd client && npm run build`
3. **Serve with Nginx:**
   - Serve `client/dist/` as static files
   - Proxy `/api` to `localhost:5000`
4. **Run backend:** `cd server && pm2 start server.js --name jobboard-api`
5. **Nginx config:**

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location /api {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location / {
        root /var/www/jobboard/client/dist;
        try_files $file $file/ /index.html;
    }
}
```

### Option B: Cloud Platform

- **Backend:** Deploy to Railway, Render, or Fly.io as a Node service
- **Frontend:** Deploy `client/dist` to Vercel, Netlify, or Cloudflare Pages
- **Database:** Use MongoDB Atlas

### Security Checklist

- [ ] Generate strong JWT secrets (`openssl rand -hex 64`)
- [ ] Enable HTTPS (Let's Encrypt / Cloudflare)
- [ ] Set `NODE_ENV=production`
- [ ] Configure CORS to only allow your domain
- [ ] Set up log rotation for `logs/` directory
- [ ] Enable MongoDB authentication
- [ ] Add CSRF protection if using cookie-based auth from browser forms
- [ ] Set up monitoring (PM2 + health endpoint)

---

## Scaling Notes

- **Database:** Add read replicas for search-heavy queries. Consider MongoDB Atlas search for full-text if text index isn't sufficient.
- **Caching:** Add Redis for session storage, API response caching (especially job listings and search results), and rate limiting state.
- **File Uploads:** Integrate S3/Cloudflare R2 for resume and logo uploads. The current schema stores URLs — just add an upload endpoint.
- **Email:** Add Resend or SendGrid for application notifications, password reset, and job alerts.
- **Search:** For advanced search (facets, fuzzy matching, geo-radius), migrate to Elasticsearch or Meilisearch.
- **Background Jobs:** Add BullMQ for email sending, sitemap regeneration, and analytics aggregation.
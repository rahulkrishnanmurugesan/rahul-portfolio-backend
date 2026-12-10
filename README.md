# rahul-portfolio-backend

REST API backend for Rahul Krishnan's DevOps Engineer portfolio.

## Stack

| Part | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js 4 |
| CORS | cors |
| Config | dotenv |
| Dev server | nodemon |
| Deployment | Render |

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/health` | Health check — returns `{ status: "ok" }` |
| GET | `/api/projects` | Full project list |
| GET | `/api/projects/:id` | Single project by id |
| GET | `/api/projects?tag=AWS` | Projects filtered by tag |
| POST | `/api/contact` | Accept a contact form submission |

### POST /api/contact — required body

```json
{
  "name":    "Your Name",
  "email":   "you@example.com",
  "subject": "Project inquiry",
  "message": "At least 20 characters here."
}
```

The response includes `"delivered": false` until an email service is wired in.

## Local setup

```bash
# 1. Copy env template
cp .env.example .env

# 2. Install dependencies
npm install

# 3. Start dev server (auto-restarts on save)
npm run dev

# 4. Test health check
curl http://localhost:5000/api/health
```

## Deploying to Render

1. Push this folder (as its own repo, or a monorepo sub-path) to GitHub.
2. Create a new **Web Service** on [render.com](https://render.com).
3. Set **Build Command**: `npm install`
4. Set **Start Command**: `npm start`
5. Add environment variables in Render's dashboard:
   - `FRONTEND_URL` → your Vercel app URL (e.g. `https://rahul-portfolio.vercel.app`)
   - `PORT` is set automatically by Render.

## Adding email delivery

Replace the `console.log` in `routes/contact.js` with a call to:
- [Nodemailer](https://nodemailer.com) + Gmail app password, **or**
- [Resend](https://resend.com) SDK, **or**
- [SendGrid](https://sendgrid.com) SDK

Then add the relevant credentials to `.env` (never to the source code).

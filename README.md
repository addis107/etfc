# ETFC Fan Zone 🥊

The mobile-first fan platform for the **Ethiopian Top Fight Championship**. Fans
predict fight winners, earn points, and climb the leaderboard — a 100% legal way
to capture the excitement of betting without any real-money gambling.

> **Why this instead of a betting site?** Real-money sports betting is currently
> banned in Ethiopia (all licenses revoked Dec 2025). This free prediction game
> builds the audience now, so you're ready the day a legal framework returns.

## What's inside

- **Home** — next fight night, live countdown, main-event preview, full card
- **Predict** — tap a fighter to pick the winner; picks lock when the event starts
- **Leaderboard** — real rankings, 10 points per correct prediction
- **Fighters** — roster with records and profiles
- **Accounts** — phone + password sign-up / login (mobile-friendly)
- **Admin panel** — add fighters, create events/fights, enter results (auto-scores)

## Tech

Next.js 16 · TypeScript · Tailwind · Prisma + SQLite · JWT cookie auth (bcrypt).

## Run it locally

```bash
npm install
npm run db:reset   # creates the database + demo data
npm run dev        # open http://localhost:3000
```

### Demo logins

| Role  | Phone        | Password    |
| ----- | ------------ | ----------- |
| Admin | `0900000000` | `admin1234` |
| Fan   | `0911111111` | `fan1234`   |

(Or just tap **Sign up** to make a fresh fan account.)

## How the game works

1. Admin creates a fight night and adds fights (in the Admin panel).
2. Fans open **Predict** and tap the fighter they think will win.
3. After each fight, the admin taps the winner — correct predictors get **+10 pts**.
4. The **Leaderboard** updates instantly.

## Going live later

- Swap SQLite for a hosted Postgres (e.g. Neon/Supabase) via `DATABASE_URL`.
- Deploy to Vercel. Set `AUTH_SECRET` to a long random string in production.
- Add phone (SMS/OTP) verification when you're ready to scale.

# Login Backend (fixed)

Express + JWT + bcrypt backend for login/signup.

## Bugs fixed from the original version
1. **Crash on missing Authorization header** — `auth.js` called `.split()` on `undefined` if no header was sent, crashing the request. Now returns a proper `401 Unauthorized` response instead.
2. **`.env` was never loaded** — `dotenv.config()` was missing from `index.js`, so the JWT secret was always the hardcoded `"acharya"`. Now loaded properly, with `.env.example` provided.
3. **Inconsistent API responses** — login sometimes returned a JSON object, sometimes a plain string. Every response is now a consistent JSON shape: `{ msg, token? }`.
4. **No input validation** — empty email/password were silently accepted. Now validated with proper `400` responses.
5. **Wrong/missing HTTP status codes** — everything returned `200`, even errors. Now uses `400`, `401`, `404`, `409`, `500` appropriately.
6. **Case-sensitive email matching** — `Abc@gmail.com` and `abc@gmail.com` were treated as different users. Emails are now normalized to lowercase.
7. Removed unused `mongoose` dependency (it was listed but never used — the app stores users in memory).

## Setup
```bash
npm install
cp .env.example .env   # then edit JWT_SECRET
npm run dev
```
Runs on `http://localhost:8888`

## Endpoints
| Method | Route | Body | Auth |
|---|---|---|---|
| POST | `/pages/register` | `{ email, password }` | No |
| POST | `/pages/login` | `{ email, password }` | No |
| GET | `/pages/home` | - | No |
| GET | `/pages/dashboard` | - | Yes — `Authorization: Bearer <token>` |

## Notes
- Users are stored in memory (`let arr = []`), so they reset whenever the server restarts. Swap this for MongoDB/PostgreSQL later for persistence — happy to help with that when you're ready.

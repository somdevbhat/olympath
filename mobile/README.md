# Olympiad Prep app (stories FE-1 to FE-4)

Needs Node 22 and an Android emulator or phone.

    npm install
    cp .env.example .env    # set the API address
    npm run android         # start the app
    npm run check           # lint, type check and tests

On a real phone, set EXPO_PUBLIC_API_URL to your computer's LAN address
(for example http://192.168.1.20:8000); 10.0.2.2 works only in the emulator.
Restart the dev server after changing .env. Use HTTPS outside local development.

## Sign in without a backend

In a second terminal run `npm run mock`, then sign in as `riya` / `practice`.
Restarting the mock ends all sessions, which is a quick way to test expiry.

## Auth API the app expects

| Request | Success | Failure |
|---|---|---|
| `POST /auth/login` `{username, password}` | `{token, user: {id, name, grade}}` | 401, 429 |
| `GET /auth/me` | `{id, name, grade}` | 401 |
| `POST /auth/logout` | 204 | |
| `GET /topics` | `[{id, name, description, available}]` | 401 |

These endpoints are proposals until the backend team confirms them.

Signed-in screens should call the API through `useAuth().authRequest`.

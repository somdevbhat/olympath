# Olympiad Prep app (story FE-1)

Needs Node 22 and an Android emulator or phone.

    npm install
    cp .env.example .env    # set the API address
    npm run android         # start the app
    npm run check           # lint, type check and tests

On a real phone, set EXPO_PUBLIC_API_URL to your computer's LAN address
(for example http://192.168.1.20:8000); 10.0.2.2 works only in the emulator.
Restart the dev server after changing .env. Use HTTPS outside local development.

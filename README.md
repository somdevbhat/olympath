# olympath

Olympiad Prep Platform.

| Folder | Contents |
|---|---|
| `mobile/` | React Native (Expo) app. Setup steps are in its README. |
| `backend/` | FastAPI service (not started in this repo yet). |
| `docs/` | Shared documents, including the API contract. |

## Working agreement

- Branch from `main` for each story, for example `feature/FE-5-read-question`.
- Start commit messages with the story ID: `FE-5: show question text and maths`.
- Run `npm run check` in `mobile/` before opening a pull request.
- Never commit `.env` files, passwords or signing keys.

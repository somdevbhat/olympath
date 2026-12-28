# API contract

Status: **proposed**, awaiting backend confirmation.

| Request | Success | Failure |
|---|---|---|
| `POST /auth/login` `{username, password}` | `{token, user: {id, name, grade}}` | 401, 429 |
| `GET /auth/me` | `{id, name, grade}` | 401 |
| `POST /auth/logout` | 204 | |
| `GET /topics` | `[{id, name, description, available}]` | 401 |

All requests except login send `Authorization: Bearer <token>`.

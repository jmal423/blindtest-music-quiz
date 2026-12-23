# BlindTest

**Real-time multiplayer music guessing game.**
Listen to song snippets, guess the artist and title, compete with friends.

I built it to play with friends. Once it was on Discord Activities, around 1,400 people played it in under four months, with no SEO.

![A round in progress](docs/round.png)

| Home | Lobby |
|---|---|
| ![Home screen](docs/home.png) | ![Lobby with genre selection](docs/lobby.png) |
| **Answer reveal** | **Final podium** |
| ![Answer reveal with track history](docs/answer.png) | ![Final podium](docs/podium.png) |

*Screenshots use sample players, songs and scores.*

---

## How genre classification works

Songs are sorted into genre categories defined for this game. I started by labelling them by hand, then used that data to fine-tune a small local model (Qwen2.5-3B with LoRA, served through Ollama).

The model returns a confidence score with each answer, and the score decides what happens next:

| Confidence | Result |
|---|---|
| Below 60%, or an invalid genre | Left unclassified |
| 60% to 85% | Waits for manual review |
| 85% or more | Verified automatically by the curation script |

Unclassified tracks are cleared by hand in the triage screen of the admin panel: play the preview, pick a genre and confirm from the keyboard, with a running count and pace. The code is in `frontend/app/admin/catalog/triage`.

| Unclassified tracks by artist | Speed triage |
|---|---|
| ![List of unclassified tracks](docs/triage-list.png) | ![One track at a time, with a suggested genre](docs/triage-speed.png) |

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 16, TypeScript, Tailwind CSS v4, Framer Motion |
| Backend | Express 5, Socket.io, PostgreSQL 16 |
| Auth | Discord OAuth2 + Discord Embedded App SDK |
| Audio | Deezer preview API (proxied) |
| AI (aux) | Ollama (genre classification pipeline) |
| Infra | Cloudflare Tunnel, Nginx, systemd, Docker (Postgres) |

## Architecture

```
Internet → Cloudflare Tunnel → Nginx (:3002) → Frontend (:3000) / Backend (:3005)
```

- **Frontend:** Next.js app with 20+ pages (lobby, game, admin, profile, leaderboard)
- **Backend:** Express + Socket.io server managing game state, rooms, player scores
- **Database:** PostgreSQL 16 with curated songs, artist links, and migration system
- **Discord Activity:** Embedded app SDK for playing inside Discord voice channels
- **AI Worker:** Separate pipeline that classifies songs by genre using Ollama

## Features

- Genre-based room creation with 39 curated genres across 7 regional groups
- Real-time guessing with Socket.io — scores update as players type
- Artist & title guess tracking with visual feedback
- Skip voting, admin controls, player kick/transfer
- 6 themes: Dark, Light, Neon Noir, Synthwave, Terminal, Fire
- Full i18n: English, French, Portuguese, Spanish
- PWA-ready, Discord Activity integration
- Admin panel for catalog management, user moderation, system metrics

## Development

```bash
# Backend
cd backend
cp .env.example .env     # configure DB, Discord secrets
npm install
npm run dev              # starts Express on :3005

# Frontend
cd frontend
npm install
npm run dev              # starts Next.js on :3000

# Database (Postgres)
docker compose up -d     # starts PostgreSQL on :5432

# Full stack
npm run dev              # runs both via concurrently
```

## License

Copyright © 2026 BlindTest — All Rights Reserved.

This software and its source code are the intellectual property of the project author. No part of this project may be reproduced, distributed, or transmitted in any form or by any means without prior written permission. Public repository access is granted for portfolio and evaluation purposes only.

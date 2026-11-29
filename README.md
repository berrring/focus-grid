# Focus Grid

Minimalist **daily habit tracker** with a Things 3-inspired light paper UI, completion ring, and 12-week consistency heatmap.

**Live Demo:** https://berrring.github.io/focus-grid/

## Backend (`backend/`) — Ruby 3.3 + Sinatra
- `GET /api/health`
- `GET /api/habits` / `POST /api/habits`
- `POST /api/checkin`
- `GET /api/heatmap` — history & streak computation

```bash
cd backend && bundle install && ruby test/habit_store_test.rb && ruby app.rb
```

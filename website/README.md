## Sarthi Website

The `website/` app is the web UI for creating projects, browsing synced files, and managing account settings.

### Required services

- Supabase project
- Postgres connection for Prisma
- Local `sync-engine/` process for filesystem mirroring

### Environment

Copy `.env.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `DATABASE_URL`
- `DIRECT_URL`
- `APP_SECRET_ENCRYPTION_KEY`

Then apply the SQL in this order:

1. `supabase-schema.sql`
2. `supabase-storage.sql`

### Development

```bash
npm install
npm run lint
npm run dev
```

Open `http://localhost:3000`.

### Sync engine

Run `../sync-engine` separately with:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SYNC_USER_ID`

Create a project in the web app first, then point its `local_path` at the real folder on disk. The engine performs an initial scan so the first snapshot appears without waiting for file edits.

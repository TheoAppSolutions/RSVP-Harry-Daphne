# Harry & Daphne’s wedding invitation

The invitation is available at `/` and `/template-1`. Guests can reply through the RSVP form. The dashboard at `/admin` can filter, export, and delete responses.

## Run locally

1. Run `npm ci`.
2. Copy `.env.example` to `.env.local` and set the Supabase URL, service role key, and admin password.
3. In the Supabase SQL editor, run `supabase/schema.sql` for a new installation. If this invitation already stores responses in `public.rsvp`, run `supabase/migrations/20261211000000_rename_rsvp.sql` instead to rename the table to `public.harry_daphne` and keep its responses.
4. Run `npm run dev`.

Event details live in `lib/event.ts`. Invitation artwork lives in `public/invitation`.

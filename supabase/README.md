# NexaBox demo deployment

In Figma Make, open **Settings → Supabase** and deploy the Edge Function to the connected NexaBox project. If using the Supabase CLI, pass the project reference explicitly; do not use the checked-in `.temp` link from an earlier project:

```sh
supabase functions deploy server --project-ref zlqcprmuzmiuworyfczu
```

Deploy `supabase/functions/server`, not an older exported Wonderzyme function. Verify `GET /functions/v1/server/health` with the demo project's public key; a successful response is `{"status":"ok","mode":"nexabox-demo"}`. For a Make-managed deployment, use its displayed function slug in place of `server`. The dashboard tries both `make-server-63cffc09` and `server`.

The app uses its bundled fictional catalog if the function is unavailable. The deployed function serves the same catalog without touching the database. Do not create or import a KV table for this demo. Requests and stock changes stay in browser memory until reload; there is no email integration.

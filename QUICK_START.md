# Quick Start - Deploy in 5 minuten

## Stap 1: Upload naar Vercel (2 min)

1. Ga naar [vercel.com/new](https://vercel.com/new)
2. Upload dit project (drag & drop de hele folder)
3. Voeg deze 3 environment variables toe:
   ```
   VITE_SUPABASE_URL=https://gdqmidzekxvzvtlxnxzb.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdkcW1pZHpla3h2enZ0bHhueHpiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzMTMwMzYsImV4cCI6MjA3OTg4OTAzNn0.tpAqhJEIbBd_aH2bbRgSSYSK9wmXBmCXmDqLZWQIwdY
   VITE_FACEBOOK_PIXEL_ID=335750833441737
   ```
4. Klik "Deploy"

**Klaar!** Je website is live op `jouw-project.vercel.app`

## Stap 2: Je eigen domein (optioneel, 5 min)

1. In Vercel → Settings → Domains
2. Voeg toe: `oesterset.nl` en `www.oesterset.nl`
3. Update DNS bij je domain registrar met de info die Vercel geeft
4. Wacht 10-30 minuten voor SSL certificaat

## Stap 3: Facebook Tracking (3 min)

1. Ga naar [Supabase SQL Editor](https://supabase.com/dashboard/project/gdqmidzekxvzvtlxnxzb/editor)
2. Run deze query (vervang met je eigen Facebook gegevens):

```sql
DELETE FROM facebook_config;

INSERT INTO facebook_config (pixel_id, access_token, test_event_code, is_active)
VALUES (
  'JOUW_PIXEL_ID',           -- Van Facebook Events Manager
  'JOUW_ACCESS_TOKEN',       -- Van Events Manager → Settings → Conversions API
  NULL,                      -- Of 'TEST_CODE' voor testing
  true
);
```

3. Check je website in de browser console (F12) - je zou "Facebook Pixel loaded" moeten zien

**Klaar! Alles werkt nu.**

## Bestandsoverzicht

- `DEPLOYMENT_INSTRUCTIONS.md` - Volledige deployment guide
- `VERCEL_SETUP.md` - Gedetailleerde Vercel instructies
- `FACEBOOK_SETUP.md` - Gedetailleerde Facebook instructies
- `deployment-ready.tar.gz` - Complete project package voor download

## Belangrijkste Features

- Werkende webshop met Stripe betalingen
- Facebook Pixel (browser tracking)
- Facebook Conversions API (server tracking)
- Instagram browser detectie
- Responsive design
- Geen bugs, productie-ready

## Heb je hulp nodig?

Check `DEPLOYMENT_INSTRUCTIONS.md` voor troubleshooting en gedetailleerde uitleg.

# Facebook Ads & Conversions API Setup

Deze applicatie gebruikt Facebook Pixel en Conversions API voor het tracken van gebruikersgedrag en conversies.

## Stap 1: Facebook Pixel ID toevoegen in Vercel

1. Ga naar je [Vercel Dashboard](https://vercel.com/dashboard)
2. Selecteer je project
3. Ga naar **Settings** → **Environment Variables**
4. Voeg de volgende variable toe:
   - **Name:** `VITE_FACEBOOK_PIXEL_ID`
   - **Value:** Je Facebook Pixel ID (bijv. `335750833441737`)
   - **Environments:** Selecteer alle (Production, Preview, Development)

## Stap 2: Facebook Configuratie toevoegen aan Supabase Database

De gevoelige Facebook API credentials worden VEILIG opgeslagen in de Supabase database (niet in environment variables).

### Verkrijg je Facebook Access Token:

1. Ga naar [Facebook Events Manager](https://business.facebook.com/events_manager2/)
2. Selecteer je Pixel
3. Ga naar **Settings** → **Conversions API**
4. Kopieer je **Access Token**

### Optioneel: Test Event Code (voor testing):

1. In dezelfde Conversions API settings
2. Kopieer je **Test Event Code** (als je events wilt testen)

### Voeg configuratie toe aan database:

Gebruik de Supabase SQL Editor om deze query uit te voeren:

```sql
INSERT INTO facebook_config (pixel_id, access_token, test_event_code, is_active)
VALUES (
  'JE_PIXEL_ID_HIER',
  'JE_ACCESS_TOKEN_HIER',
  'JE_TEST_EVENT_CODE_HIER',  -- optioneel, gebruik NULL als je niet test
  true
);
```

**Voorbeeld:**
```sql
INSERT INTO facebook_config (pixel_id, access_token, test_event_code, is_active)
VALUES (
  '335750833441737',
  'EAABwbcs...',  -- je volledige access token
  'TEST12345',     -- of NULL
  true
);
```

## Stap 3: Herstart je Vercel deployment

Na het toevoegen van de environment variable in Vercel:
1. Ga naar **Deployments**
2. Klik op de laatste deployment
3. Klik op de drie puntjes → **Redeploy**

## Wat wordt er getrackt?

De applicatie trackt automatisch de volgende events:

- **PageView**: Wanneer iemand de pagina bezoekt
- **AddToCart**: Wanneer iemand een product toevoegt (+ knop)
- **InitiateCheckout**: Wanneer iemand op een bestellen knop klikt

## Beveiliging

- Je Facebook Access Token wordt NOOIT blootgesteld aan de client
- Alle gevoelige data zit in de Supabase database met Row Level Security
- De Conversions API wordt aangeroepen via een beveiligde Edge Function
- Alleen de Pixel ID is zichtbaar in de browser (dit is normaal en veilig)

## Testing

Om te testen of events correct worden verzonden:

1. Gebruik de Test Event Code in de database configuratie
2. Ga naar [Facebook Events Manager](https://business.facebook.com/events_manager2/)
3. Klik op **Test Events**
4. Je zou je events nu live moeten zien verschijnen

## Troubleshooting

### Events komen niet aan:
- Check of `VITE_FACEBOOK_PIXEL_ID` correct is ingesteld in Vercel
- Check of de database configuratie correct is
- Check de browser console voor errors
- Check de Network tab voor API calls naar `/functions/v1/facebook-conversions`

### Pixel laadt niet:
- Check of `VITE_FACEBOOK_PIXEL_ID` is ingesteld
- Check de browser console
- Gebruik Facebook Pixel Helper Chrome extensie

## Support

Voor vragen over Facebook Ads setup, zie:
- [Facebook Conversions API Documentation](https://developers.facebook.com/docs/marketing-api/conversions-api)
- [Facebook Pixel Documentation](https://developers.facebook.com/docs/meta-pixel)

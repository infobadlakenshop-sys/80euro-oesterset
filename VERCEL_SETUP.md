# Vercel Setup - Stap voor Stap

Volg deze stappen om je Facebook Ads tracking werkend te krijgen in Vercel.

## Stap 1: Environment Variables instellen in Vercel

### 1.1 Ga naar je Vercel Project Settings

1. Open [vercel.com](https://vercel.com)
2. Klik op je project
3. Klik op **Settings** (bovenaan)
4. Klik op **Environment Variables** (in de sidebar links)

### 1.2 Voeg je Facebook Pixel ID toe

Klik op **Add New** en voeg toe:

- **Key (Name):** `VITE_FACEBOOK_PIXEL_ID`
- **Value:** Je Facebook Pixel ID (bijvoorbeeld: `335750833441737`)
- **Environments:** Selecteer **alle 3**: ✓ Production, ✓ Preview, ✓ Development
- Klik **Save**

### 1.3 Controleer je Supabase variables

Zorg dat deze er ook staan (deze zouden er al moeten zijn):

- `VITE_SUPABASE_URL` = `https://gdqmidzekxvzvtlxnxzb.supabase.co`
- `VITE_SUPABASE_ANON_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdkcW1pZHpla3h2enZ0bHhueHpiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzMTMwMzYsImV4cCI6MjA3OTg4OTAzNn0.tpAqhJEIbBd_aH2bbRgSSYSK9wmXBmCXmDqLZWQIwdY`

Zo niet, voeg ze toe op dezelfde manier als hierboven.

## Stap 2: Facebook Configuratie in Supabase

### 2.1 Verkrijg je Facebook gegevens

#### Facebook Pixel ID vinden:
1. Ga naar [Facebook Events Manager](https://business.facebook.com/events_manager2/)
2. Selecteer je Data Source (Pixel)
3. Je Pixel ID staat rechtsboven (bijvoorbeeld: `335750833441737`)

#### Facebook Access Token verkrijgen:
1. In dezelfde Events Manager
2. Klik op **Settings** (tandwiel icoon)
3. Scroll naar **Conversions API**
4. Klik op **Generate Access Token**
5. Kopieer de volledige token (begint met `EAABw...`)

#### Optioneel - Test Event Code:
1. In Settings → Conversions API
2. Onder **Test Events**
3. Kopieer de Test Event Code (bijvoorbeeld: `TEST12345`)

### 2.2 Voeg configuratie toe aan Supabase

1. Ga naar je [Supabase Dashboard](https://supabase.com/dashboard)
2. Selecteer je project: `gdqmidzekxvzvtlxnxzb`
3. Klik op **SQL Editor** (in de sidebar)
4. Klik op **New Query**
5. Plak deze query (vervang de waarden met jouw gegevens):

```sql
INSERT INTO facebook_config (pixel_id, access_token, test_event_code, is_active)
VALUES (
  '335750833441737',           -- Vervang met JOUW pixel ID
  'EAABwbcs...',               -- Vervang met JOUW volledige access token
  'TEST12345',                 -- Vervang met JOUW test code, of gebruik NULL
  true
);
```

6. Klik op **Run** (of druk Ctrl+Enter)
7. Je zou een success bericht moeten zien

### 2.3 Controleer of het werkt

```sql
SELECT * FROM facebook_config WHERE is_active = true;
```

Je zou 1 rij moeten zien met je configuratie.

## Stap 3: Redeploy in Vercel

**BELANGRIJK:** Na het toevoegen van environment variables moet je je project opnieuw deployen!

### Optie A: Automatisch (Aanbevolen)
1. Ga naar je project in Vercel
2. Klik op **Deployments** (bovenaan)
3. Vind je laatste deployment
4. Klik op de **drie puntjes** (...) rechts
5. Klik op **Redeploy**
6. Klik **Redeploy** in de popup
7. Wacht tot de deployment klaar is (groen vinkje)

### Optie B: Via Git
1. Maak een kleine change in je code (bijv. een spatie toevoegen)
2. Commit en push naar je Git repository
3. Vercel deployt automatisch

## Stap 4: Testen of het werkt

### 4.1 Open je live website
1. Ga naar je Vercel URL (bijvoorbeeld: `https://jouw-project.vercel.app`)
2. Open de **browser console** (F12 → Console tab)

### 4.2 Check Facebook Pixel
In de console zou je dit moeten zien:
```
Facebook Pixel loaded
PageView event tracked
```

### 4.3 Test een event
1. Klik op de **+** knop bij een product
2. In de console zou je moeten zien:
```
AddToCart event tracked
```

3. Klik op een **Bestel** knop
4. In de console zou je moeten zien:
```
InitiateCheckout event tracked
```

### 4.4 Check in Facebook Events Manager
1. Ga naar [Facebook Events Manager](https://business.facebook.com/events_manager2/)
2. Selecteer je Pixel
3. Je zou events moeten zien in de **Events** tab
4. Als je Test Event Code gebruikt, check de **Test Events** tab

## Troubleshooting

### "Pixel ID not found" in console
- Check of `VITE_FACEBOOK_PIXEL_ID` correct is ingesteld in Vercel
- Check of je hebt geredeployed na het toevoegen van de variable
- Check of er geen spaties in de Pixel ID staan

### Events komen niet aan in Facebook
- Check of de Supabase configuratie correct is (run de SELECT query)
- Check of je Access Token nog geldig is
- Check de Network tab in browser developer tools voor errors
- Kijk naar `/functions/v1/facebook-conversions` calls

### "Configuration not found" error
- De Supabase configuratie is niet toegevoegd
- Ga terug naar Stap 2.2 en voeg de configuratie toe
- Check of `is_active = true`

### Build fails in Vercel
- Check de build logs in Vercel
- Zorg dat alle dependencies in package.json staan
- Check of er geen syntax errors zijn

## Handige Links

- [Vercel Dashboard](https://vercel.com/dashboard)
- [Supabase Dashboard](https://supabase.com/dashboard/project/gdqmidzekxvzvtlxnxzb)
- [Facebook Events Manager](https://business.facebook.com/events_manager2/)
- [Facebook Pixel Helper Chrome Extension](https://chrome.google.com/webstore/detail/facebook-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc)

## Veelgestelde Vragen

### Is het veilig om mijn Pixel ID te tonen?
Ja, de Pixel ID mag publiek zijn. Deze wordt in de browser code geladen en dat is normaal. Je Access Token blijft veilig verborgen in de Supabase database.

### Moet ik betalen voor Conversions API?
Nee, de Conversions API is gratis te gebruiken voor al je events.

### Kan ik meerdere websites tracken met dezelfde Pixel?
Ja, maar elke website moet zijn eigen configuratie hebben in de database. Voeg gewoon meerdere rijen toe aan de `facebook_config` tabel.

### Hoe verwijder ik de test mode?
Update de database en zet `test_event_code` op `NULL`:
```sql
UPDATE facebook_config
SET test_event_code = NULL
WHERE pixel_id = 'JOUW_PIXEL_ID';
```

## Klaar!

Als je alle stappen hebt gevolgd, zou Facebook tracking nu moeten werken op je live Vercel website!

Bij problemen, check de troubleshooting sectie hierboven.

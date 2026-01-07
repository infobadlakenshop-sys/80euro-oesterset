# Oesterset - Facebook Ads Setup

Welkom! Deze applicatie is klaar voor Facebook Ads tracking met Pixel en Conversions API.

## 📋 Quick Start

Volg deze volgorde:

1. **Begin hier:** Open `CHECKLIST.md` en vink de stappen af terwijl je ze doorloopt
2. **Gedetailleerde instructies:** Zie `VERCEL_SETUP.md` voor screenshots en uitleg
3. **Database setup:** Gebruik `setup_facebook_config.sql` in Supabase SQL Editor

## 📁 Belangrijke Bestanden

| Bestand | Doel |
|---------|------|
| `CHECKLIST.md` | Simpele checklist om af te vinken |
| `VERCEL_SETUP.md` | Complete stap-voor-stap instructies |
| `setup_facebook_config.sql` | SQL script voor database setup |
| `FACEBOOK_SETUP.md` | Technische documentatie (geavanceerd) |

## 🚀 Snelle Samenvatting

### Wat je nodig hebt:
- Facebook Pixel ID
- Facebook Access Token
- Vercel account (met je project)
- Supabase account (al geconfigureerd)

### Wat je moet doen:
1. Voeg `VITE_FACEBOOK_PIXEL_ID` toe in Vercel environment variables
2. Voeg je configuratie toe in Supabase database (via SQL script)
3. Redeploy je project in Vercel
4. Test op je live website

### Totale tijd:
Ongeveer 10-15 minuten als je alle gegevens al hebt.

## ✨ Wat wordt er getrackt?

De applicatie trackt automatisch:

- **PageView**: Elke keer dat iemand de pagina bezoekt
- **AddToCart**: Wanneer iemand op de + knop klikt (product toevoegt)
- **InitiateCheckout**: Wanneer iemand op een Bestel knop klikt

Alle events worden verzonden naar:
1. Facebook Pixel (in de browser)
2. Conversions API (via server)

Dit geeft je de meest accurate tracking!

## 🔒 Beveiliging

Je Facebook Access Token wordt NOOIT blootgesteld:
- Token zit veilig in Supabase database
- Alleen server-side edge functions hebben toegang
- Client-side code ziet alleen je Pixel ID (dat mag)

## 🆘 Hulp Nodig?

### Stap voor stap setup niet duidelijk?
→ Open `VERCEL_SETUP.md` voor gedetailleerde instructies met voorbeelden

### Events komen niet aan?
→ Check de Troubleshooting sectie in `VERCEL_SETUP.md`

### Hoe test ik of het werkt?
→ Zie sectie "Stap 5: Testen" in `CHECKLIST.md`

### Errors in de console?
→ Check de browser console voor specifieke foutmeldingen
→ Zie Troubleshooting in `VERCEL_SETUP.md` voor oplossingen

## 🔗 Handige Links

- [Vercel Dashboard](https://vercel.com/dashboard)
- [Supabase Dashboard](https://supabase.com/dashboard/project/gdqmidzekxvzvtlxnxzb)
- [Facebook Events Manager](https://business.facebook.com/events_manager2/)
- [Facebook Pixel Helper](https://chrome.google.com/webstore/detail/facebook-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc)

## 📊 Projectstructuur

```
project/
├── src/
│   ├── App.tsx              # Hoofdcomponent met tracking
│   ├── FacebookPixel.tsx    # Pixel & Conversions API logica
│   └── ...
├── supabase/
│   ├── functions/
│   │   └── facebook-conversions/  # Edge function voor API calls
│   └── migrations/
│       └── ...create_facebook_config.sql  # Database schema
├── CHECKLIST.md             # ← START HIER
├── VERCEL_SETUP.md          # Gedetailleerde instructies
├── setup_facebook_config.sql # SQL script voor database
└── FACEBOOK_SETUP.md        # Technische docs
```

## ✅ Success!

Als je setup compleet is:
- Je ziet console logs in de browser ("Facebook Pixel loaded", "Tracking event: ...")
- Events verschijnen in Facebook Events Manager
- Je Vercel deployment is groen
- Je database configuratie is actief

**Succes met je advertenties!** 🎉

---

Bij vragen of problemen, start met de Troubleshooting sectie in `VERCEL_SETUP.md`.

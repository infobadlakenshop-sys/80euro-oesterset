# Facebook Ads Setup Checklist

Vink af wat je hebt gedaan:

## 1️⃣ Facebook Gegevens Verzamelen

- [ ] Facebook Pixel ID gevonden (Events Manager → rechtsboven)
- [ ] Access Token gegenereerd (Events Manager → Settings → Conversions API)
- [ ] Test Event Code gekopieerd (optioneel, voor testen)

## 2️⃣ Vercel Environment Variables

Ga naar: Vercel Dashboard → Je Project → Settings → Environment Variables

- [ ] `VITE_FACEBOOK_PIXEL_ID` toegevoegd
  - Value: Je Pixel ID (bijv. `335750833441737`)
  - Environments: ✓ Production, ✓ Preview, ✓ Development

- [ ] `VITE_SUPABASE_URL` bestaat (zou er al moeten zijn)
  - Value: `https://gdqmidzekxvzvtlxnxzb.supabase.co`

- [ ] `VITE_SUPABASE_ANON_KEY` bestaat (zou er al moeten zijn)
  - Value: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (lange string)

## 3️⃣ Supabase Database Configuratie

Ga naar: Supabase Dashboard → SQL Editor

- [ ] `setup_facebook_config.sql` bestand geopend
- [ ] Jouw Pixel ID ingevuld in de query
- [ ] Jouw Access Token ingevuld in de query
- [ ] Test Event Code ingevuld (of NULL laten)
- [ ] Query uitgevoerd (Run knop of Ctrl+Enter)
- [ ] Success bericht gezien
- [ ] Gecontroleerd met: `SELECT * FROM facebook_config WHERE is_active = true;`

## 4️⃣ Vercel Redeploy

- [ ] Naar Vercel Dashboard → Deployments gegaan
- [ ] Laatste deployment gevonden
- [ ] Op de drie puntjes (...) geklikt
- [ ] "Redeploy" geselecteerd
- [ ] Redeploy bevestigd
- [ ] Gewacht tot deployment klaar is (groen vinkje)

## 5️⃣ Testen

- [ ] Live website geopend in browser
- [ ] Browser console geopend (F12 → Console tab)
- [ ] "Facebook Pixel loaded" gezien in console
- [ ] "PageView event tracked" gezien in console
- [ ] Op + knop geklikt bij product
- [ ] "AddToCart event tracked" gezien in console
- [ ] Op Bestel knop geklikt
- [ ] "InitiateCheckout event tracked" gezien in console

## 6️⃣ Facebook Events Manager Check

- [ ] Facebook Events Manager geopend
- [ ] Juiste Pixel geselecteerd
- [ ] Events zichtbaar in de Events tab
- [ ] (Als test mode) Events zichtbaar in Test Events tab

## ✅ Klaar!

Als alle vakjes zijn afgevinkt, werkt je Facebook tracking correct!

---

## ❌ Problemen?

Zie VERCEL_SETUP.md → Troubleshooting sectie voor hulp bij:
- Pixel niet gevonden
- Events komen niet aan
- Configuration errors
- Build failures

---

## 📞 Support Links

- [Vercel Dashboard](https://vercel.com/dashboard)
- [Supabase Dashboard](https://supabase.com/dashboard/project/gdqmidzekxvzvtlxnxzb)
- [Facebook Events Manager](https://business.facebook.com/events_manager2/)
- [Facebook Pixel Helper](https://chrome.google.com/webstore/detail/facebook-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc) (Chrome extensie)

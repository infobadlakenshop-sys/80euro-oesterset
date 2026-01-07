-- Facebook Conversions API Configuratie
-- Voer dit script uit in de Supabase SQL Editor

-- STAP 1: Vervang onderstaande waarden met jouw eigen gegevens
--
-- Waar vind je deze gegevens?
-- - Pixel ID: Facebook Events Manager → Selecteer je Data Source → Rechtsboven zie je het ID
-- - Access Token: Events Manager → Settings → Conversions API → Generate Access Token
-- - Test Event Code (optioneel): Events Manager → Settings → Test Events → Kopieer de code
--
-- Let op: De Access Token begint meestal met "EAABw..." en is erg lang (200+ karakters)

INSERT INTO facebook_config (
  pixel_id,
  access_token,
  test_event_code,
  is_active
) VALUES (
  'JE_PIXEL_ID_HIER',           -- Bijvoorbeeld: '335750833441737'
  'JE_ACCESS_TOKEN_HIER',       -- Bijvoorbeeld: 'EAABwbcs...' (hele lange string)
  NULL,                         -- Gebruik NULL als je niet test, anders 'TEST12345'
  true                          -- true = tracking is actief
);

-- STAP 2: Na het invoeren, controleer of het werkt:
SELECT * FROM facebook_config WHERE is_active = true;

-- Je zou nu 1 rij moeten zien met jouw configuratie

-- ============================================================================
-- Extra commando's (alleen gebruiken als nodig)
-- ============================================================================

-- Als je de configuratie wilt updaten:
-- UPDATE facebook_config
-- SET access_token = 'NIEUWE_ACCESS_TOKEN_HIER'
-- WHERE pixel_id = 'JOUW_PIXEL_ID';

-- Als je test mode wilt uitschakelen:
-- UPDATE facebook_config
-- SET test_event_code = NULL
-- WHERE pixel_id = 'JOUW_PIXEL_ID';

-- Als je tracking tijdelijk wilt uitschakelen:
-- UPDATE facebook_config
-- SET is_active = false
-- WHERE pixel_id = 'JOUW_PIXEL_ID';

-- Als je alles wilt verwijderen en opnieuw beginnen:
-- DELETE FROM facebook_config WHERE pixel_id = 'JOUW_PIXEL_ID';

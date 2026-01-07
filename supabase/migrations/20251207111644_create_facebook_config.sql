/*
  # Facebook Ads & Conversions API Configuration
  
  1. New Tables
    - `facebook_config`
      - `id` (uuid, primary key)
      - `pixel_id` (text) - Facebook Pixel ID
      - `access_token` (text) - Facebook API Access Token (encrypted)
      - `test_event_code` (text, optional) - For testing events
      - `is_active` (boolean) - Whether tracking is enabled
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
  
  2. Security
    - Enable RLS on `facebook_config` table
    - NO public access - only accessible via service role
    - This ensures API tokens are never exposed to the client
*/

CREATE TABLE IF NOT EXISTS facebook_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pixel_id text NOT NULL,
  access_token text NOT NULL,
  test_event_code text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE facebook_config ENABLE ROW LEVEL SECURITY;

-- No policies - only accessible via service role through edge functions
-- This keeps all sensitive data completely private
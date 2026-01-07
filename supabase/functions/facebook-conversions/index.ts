import { createClient } from 'npm:@supabase/supabase-js@2';
import { createHmac } from 'node:crypto';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface FacebookEvent {
  event_name: string;
  event_time: number;
  event_source_url: string;
  user_data: {
    client_ip_address?: string;
    client_user_agent?: string;
    fbc?: string;
    fbp?: string;
  };
  custom_data?: Record<string, any>;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Get Facebook config from database
    const { data: config, error: configError } = await supabase
      .from('facebook_config')
      .select('*')
      .eq('is_active', true)
      .maybeSingle();

    if (configError || !config) {
      return new Response(
        JSON.stringify({ error: 'Facebook configuration not found' }),
        {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Parse request body
    const eventData: FacebookEvent = await req.json();

    // Prepare event for Facebook
    const fbEvent = {
      data: [
        {
          event_name: eventData.event_name,
          event_time: eventData.event_time,
          event_source_url: eventData.event_source_url,
          action_source: 'website',
          user_data: eventData.user_data,
          custom_data: eventData.custom_data || {},
        },
      ],
      test_event_code: config.test_event_code || undefined,
    };

    // Send to Facebook Conversions API
    const fbResponse = await fetch(
      `https://graph.facebook.com/v18.0/${config.pixel_id}/events?access_token=${config.access_token}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(fbEvent),
      }
    );

    const fbResult = await fbResponse.json();

    return new Response(
      JSON.stringify({ success: true, result: fbResult }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
import { useEffect } from 'react';

interface FacebookPixelProps {
  pixelId: string;
}

declare global {
  interface Window {
    fbq: any;
    _fbq: any;
  }
}

export const FacebookPixel = ({ pixelId }: FacebookPixelProps) => {
  useEffect(() => {
    if (!pixelId) {
      console.warn('Facebook Pixel ID not configured');
      return;
    }

    const script = document.createElement('script');
    script.innerHTML = `
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '${pixelId}');
      fbq('track', 'PageView');
    `;
    document.head.appendChild(script);

    const noscript = document.createElement('noscript');
    noscript.innerHTML = `<img height="1" width="1" style="display:none"
      src="https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1" />`;
    document.body.appendChild(noscript);

    console.log('Facebook Pixel loaded with ID:', pixelId);

    return () => {
      document.head.removeChild(script);
      document.body.removeChild(noscript);
    };
  }, [pixelId]);

  return null;
};

export const trackEvent = async (eventName: string, customData?: Record<string, any>) => {
  console.log(`Tracking event: ${eventName}`, customData);

  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', eventName, customData);
  }

  try {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;

    if (!supabaseUrl) {
      console.warn('Supabase URL not configured');
      return;
    }

    const fbp = getCookie('_fbp');
    const fbc = getCookie('_fbc');

    const eventData = {
      event_name: eventName,
      event_time: Math.floor(Date.now() / 1000),
      event_source_url: window.location.href,
      user_data: {
        client_ip_address: undefined,
        client_user_agent: navigator.userAgent,
        fbp: fbp || undefined,
        fbc: fbc || undefined,
      },
      custom_data: customData,
    };

    const apiUrl = `${supabaseUrl}/functions/v1/facebook-conversions`;
    const headers = {
      'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
    };

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(eventData),
    });

    if (response.ok) {
      console.log(`✓ ${eventName} event sent to Conversions API`);
    } else {
      const error = await response.text();
      console.error(`Failed to send ${eventName} to Conversions API:`, error);
    }
  } catch (error) {
    console.error('Error tracking event:', error);
  }
};

function getCookie(name: string): string | null {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
  return null;
}

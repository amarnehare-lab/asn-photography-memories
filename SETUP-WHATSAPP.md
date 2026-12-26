# WhatsApp wishes setup
1. Run supabase/whatsapp.sql (after schema.sql and event-forms.sql).
2. Meta Business account: create an app with WhatsApp, add your business phone number and payment method.
3. In WhatsApp Manager create two templates (category: Marketing). Header: Image (only if you will send a poster).
   asn_birthday:    Happy Birthday {{1}}! {{2}} From ASN Photography Memories. Reply STOP to opt out.
   asn_anniversary: Happy Anniversary {{1}}! {{2}} From ASN Photography Memories. Reply STOP to opt out.
   A template with an image header needs a poster saved in admin; one without a header needs no poster.
4. Add the new variables from .env.example on your host. These are secrets: never prefix them with NEXT_PUBLIC_.
   WHATSAPP_API_VERSION is shown in the Meta API setup page (format vNN.0). Use a permanent system user token.
5. Meta webhook URL: https://YOUR-DOMAIN/api/whatsapp/webhook, your verify token, subscribe to "messages".
6. Supabase SQL Editor: enable extensions pg_cron and pg_net, then run:
   select cron.schedule('asn-wishes','*/15 * * * *', $$select net.http_get(url:='https://YOUR-DOMAIN/api/cron/wishes', headers:='{"Authorization":"Bearer YOUR_CRON_SECRET"}'::jsonb, timeout_milliseconds:=60000)$$);
7. Test with your own number as a client (birthday = today, consent on) before enabling for others.

import { createClient } from 'npm:@supabase/supabase-js@2.49.4';

const origin = 'https://jchamplong.github.io';
const redirectTo = origin + '/regards-des-roselieres/';
const headers = {
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store'
};
const reply = (status, data) => new Response(JSON.stringify(data), {status, headers});

Deno.serve(async request => {
  if (request.method === 'OPTIONS') return new Response(null, {status:204, headers});
  if (request.method !== 'POST') return reply(405, {error:'method'});
  const jwt = request.headers.get('Authorization')?.match(/^Bearer (\S+)$/i)?.[1];
  if (!jwt) return reply(401, {error:'session'});

  try {
    const client = createClient(Deno.env.get('SUPABASE_URL'), Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),
      {auth:{persistSession:false,autoRefreshToken:false}});
    const {data:{user}, error} = await client.auth.getUser(jwt);
    if (error || !user?.email_confirmed_at) return reply(401, {error:'session'});
    if (user.app_metadata?.roselieres_inviter !== true) return reply(403, {error:'forbidden'});

    const body = await request.json().catch(() => null);
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(400, {error:'email'});

    const {error: reservationError} = await client.rpc('reserve_roselieres_invitation',{invited_email:email});
    if (reservationError) return reply(500, {error:'reservation'});
    const invite = await client.auth.admin.generateLink({type:'invite',email,options:{redirectTo}});
    if (invite.error || !invite.data?.properties?.action_link || !invite.data?.user?.id)
      return reply(invite.error?.status === 429 ? 429 : 409, {error:'invite'});
    const {error: membershipError} = await client.from('pilot_members')
      .upsert({member:invite.data.user.id},{onConflict:'member',ignoreDuplicates:true});
    if (membershipError) return reply(500, {error:'membership'});
    return reply(200, {link:invite.data.properties.action_link});
  } catch {
    return reply(500, {error:'unavailable'});
  }
});

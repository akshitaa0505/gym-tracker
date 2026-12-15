// Runs once a day on Netlify and makes a small read from Supabase.
// Free Supabase projects pause after 7 days with no activity; this stops that.
// It only reads. The publishable key is the same one index.html already uses.
const SUPABASE_URL = 'https://ryrfxanmbogcqdusqzms.supabase.co';
const SUPABASE_KEY = 'sb_publishable_smj6nucqkli4aXddNKXphw_Jnv3rTo3';

export default async () => {
  const res = await fetch(SUPABASE_URL + '/rest/v1/exercises?select=id&limit=1', {
    headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY },
  });
  console.log('Supabase keep-alive:', res.status);
  return new Response('ok');
};

export const config = { schedule: '@daily' };

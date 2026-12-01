/**
 * Supabase's modern sb_secret_ / sb_publishable_ API keys are opaque
 * gateway credentials, not JWTs. Keep them solely in the apikey header.
 * The legacy anon / service_role API keys are JWTs and may also be used
 * in the Authorization Bearer header.
 *
 * Do not put privileged keys in client components or NEXT_PUBLIC_* variables.
 */
export function supabaseApiHeaders(key:string):Record<string,string>{
  if(!key||/\s/.test(key))throw new Error('Invalid Supabase API key configuration');
  if(key.startsWith('sb_secret_')||key.startsWith('sb_publishable_')){
    return {apikey:key};
  }
  return {apikey:key,Authorization:'Bearer '+key};
}

/**
 * Safe, low-cardinality diagnostics for server-side Supabase writes.
 *
 * Never log response bodies, credentials, URLs, user input, or request headers.
 * An HTTP 401 can have multiple configuration causes and must not be treated
 * as proof that a specific key was wrong.
 */
export function supabaseWriteFailureReason(status:number):string {
  switch(status){
    case 401: return 'credential_rejected_or_project_mismatch';
    case 403: return 'insufficient_privileges';
    case 404: return 'resource_or_rpc_missing';
    case 409: return 'database_conflict';
    case 429: return 'upstream_rate_limited';
    default:
      return status>=500?'upstream_unavailable':'upstream_rejected';
  }
}

export function logSupabaseWriteFailure(operation:string,status:number):void {
  // Operation values are fixed literals at the call sites.
  console.error('RankLanka Supabase write failed:',operation,
    'HTTP',status,'reason',supabaseWriteFailureReason(status));
}

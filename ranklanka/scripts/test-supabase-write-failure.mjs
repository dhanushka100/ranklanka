import assert from 'node:assert/strict';
import test from 'node:test';
import {supabaseWriteFailureReason} from '../lib/supabase-write-failure.ts';

test('classifies privileged credential rejection without claiming a single cause',()=>{
  assert.equal(supabaseWriteFailureReason(401),'credential_rejected_or_project_mismatch');
});
test('classifies permission, missing RPC, and upstream failures',()=>{
  assert.equal(supabaseWriteFailureReason(403),'insufficient_privileges');
  assert.equal(supabaseWriteFailureReason(404),'resource_or_rpc_missing');
  assert.equal(supabaseWriteFailureReason(429),'upstream_rate_limited');
  assert.equal(supabaseWriteFailureReason(503),'upstream_unavailable');
  assert.equal(supabaseWriteFailureReason(400),'upstream_rejected');
});

import assert from 'node:assert/strict';
import {submissionConfigReady} from '../lib/submission-config.ts';

const base = 'https://project.supabase.co';

assert.equal(submissionConfigReady({
  base, publicKey: undefined, privilegedKey: 'server-only', secureMode: true
}), true, 'secure RPC mode must not require an unused public key');

assert.equal(submissionConfigReady({
  base, publicKey: 'public-key', privilegedKey: undefined, secureMode: true
}), false, 'secure RPC mode must fail closed without its privileged key');

assert.equal(submissionConfigReady({
  base, publicKey: undefined, privilegedKey: 'server-only', secureMode: false
}), false, 'legacy mode must require its public key');

assert.equal(submissionConfigReady({
  base, publicKey: 'public-key', privilegedKey: undefined, secureMode: false
}), true, 'legacy mode remains available when explicitly selected');

assert.equal(submissionConfigReady({
  base: undefined, publicKey: 'public-key', privilegedKey: 'server-only', secureMode: true
}), false, 'both modes require the Supabase project URL');

console.log('Submission configuration tests passed.');

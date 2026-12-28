export type SubmissionConfig = {
  base: string | undefined;
  publicKey: string | undefined;
  privilegedKey: string | undefined;
  secureMode: boolean;
};

/**
 * The secure RPC path authenticates with the privileged server-side key only.
 * The public anonymous key is needed solely by the legacy direct-insert path.
 */
export function submissionConfigReady(config: SubmissionConfig): boolean {
  if (!config.base) return false;
  return config.secureMode
    ? Boolean(config.privilegedKey)
    : Boolean(config.publicKey);
}

export type CronCollectionSummary={
  requested:number;
  returned:number;
  fresh:number;
  cachedFallbackExcluded:number;
  missingFromApi:number;
  incomplete:boolean;
};

/** Summarize expected versus actual API rows without exposing channel IDs. */
export function summarizeCronCollection(
  requested:number,
  returned:number,
  fresh:number,
  incomplete:boolean
):CronCollectionSummary{
  const safeRequested=Number.isSafeInteger(requested)&&requested>=0?requested:0;
  const safeReturned=Number.isSafeInteger(returned)&&returned>=0?returned:0;
  const safeFresh=Number.isSafeInteger(fresh)&&fresh>=0?Math.min(fresh,safeRequested):0;
  return {
    requested:safeRequested,
    returned:safeReturned,
    fresh:safeFresh,
    cachedFallbackExcluded:Math.max(0,safeReturned-safeFresh),
    missingFromApi:Math.max(0,safeRequested-safeFresh),
    incomplete:Boolean(incomplete)
  };
}

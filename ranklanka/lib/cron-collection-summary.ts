export type CronCollectionSummary={
  returned:number;
  fresh:number;
  cachedFallbackExcluded:number;
  incomplete:boolean;
};

/** Summarize collection health without exposing channel IDs or API details. */
export function summarizeCronCollection(
  returned:number,
  fresh:number,
  incomplete:boolean
):CronCollectionSummary{
  const safeReturned=Number.isSafeInteger(returned)&&returned>=0?returned:0;
  const safeFresh=Number.isSafeInteger(fresh)&&fresh>=0?Math.min(fresh,safeReturned):0;
  return {
    returned:safeReturned,
    fresh:safeFresh,
    cachedFallbackExcluded:safeReturned-safeFresh,
    incomplete:Boolean(incomplete)
  };
}

/** Daily measurements must come from a network response, never Next's shared data cache. */
export function youtubeFetchCache(seconds:number,fresh=false):
 {cache:'no-store'}|{next:{revalidate:number}} {
 return fresh?{cache:'no-store'}:{next:{revalidate:seconds}};
}

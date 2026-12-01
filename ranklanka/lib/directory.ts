import dataset from '../content/curated-directory.json';

export type ReferenceListing={
  name:string;
  url:string;
  description:string;
  sourceUrl:string;
  /** Optional editorial topic for navigation; never a popularity metric. */
  topic?:string;
};
export type DirectoryListing=ReferenceListing&{origin:'editorial'|'approved'};

function publicUrl(raw:string):boolean{
  try{
    const parsed=new URL(raw);
    return parsed.protocol==='https:'&&!!parsed.hostname&&
      !parsed.username&&!parsed.password;
  }catch{return false;}
}

export function directoryReferences(category:string):ReferenceListing[]{
  const groups=dataset.categories as Record<string,ReferenceListing[]>;
  return (groups[category]||[]).filter(entry=>
    typeof entry.name==='string'&&typeof entry.description==='string'&&
    publicUrl(entry.url)&&publicUrl(entry.sourceUrl)
  ).sort((a,b)=>a.name.localeCompare(b.name));
}

export function directoryCounts():Record<string,number>{
  return Object.fromEntries(Object.keys(dataset.categories).map(category=>[
    category,directoryReferences(category).length
  ]));
}
export const directoryReviewDate=dataset.updatedOn;

export function combineDirectory(reference:ReferenceListing[],approved:{
  id:string;name:string;description:string;url:string
}[]):DirectoryListing[]{
  const seen=new Set(reference.map(x=>x.url.toLowerCase().replace(/\/$/,'')));
  const rows:DirectoryListing[]=reference.map(x=>({...x,origin:'editorial'}));
  for(const row of approved){
    if(!publicUrl(row.url))continue;
    const key=row.url.toLowerCase().replace(/\/$/,'');
    if(seen.has(key))continue;
    seen.add(key);
    rows.push({
      name:row.name,
      description:row.description,
      url:row.url,
      sourceUrl:row.url,
      origin:'approved'
    });
  }
  return rows.sort((a,b)=>a.name.localeCompare(b.name));
}

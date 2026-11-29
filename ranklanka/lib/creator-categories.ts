export const creatorCategories = ['gaming','food','tech','comedy'] as const;
export type CreatorCategory = typeof creatorCategories[number];
export function classify(name:string, description:string):string {
 const text=(name+' '+description).toLowerCase();
 const rules: [string,RegExp][] = [['gaming',/gaming|gameplay|free fire|pubg|minecraft/],['food',/cooking|cookbook|recipes|kitchen|food|ඉවුම්/],['tech',/technology|tech review|smartphone|gadgets|tech news/],['comedy',/comedy|comedian|funny videos|sketch comedy/]];
 const matches=rules.filter(([,pattern])=>pattern.test(text));return matches.length===1?matches[0][0]:'Unclassified';
}

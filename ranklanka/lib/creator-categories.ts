// Simple keyword estimates only. A match is not a verified classification.
export const creatorCategories=[
  'gaming','food','tech','comedy','travel','music','education','sports'
] as const;
export type CreatorCategory=typeof creatorCategories[number];

export function classify(name:string,description:string):string{
  const text=(name+' '+description).toLowerCase();
  const rules:[CreatorCategory,RegExp][]=[
    ['gaming',/gaming|gameplay|free fire|pubg|minecraft|esports/],
    ['food',/cooking|cookbook|recipes|kitchen|food|ඉවුම්|ආහාර/],
    ['tech',/technology|tech review|smartphone|gadgets|software tutorial|තාක්ෂණ/],
    ['comedy',/comedy|comedian|funny videos|sketch comedy|විකට/],
    ['travel',/travel|tourism|adventure vlog|backpacking|සංචාර/],
    ['music',/music|official song|singer|cover song|සංගීත/],
    ['education',/education|tuition|school lesson|exam preparation|විභාග|අධ්‍යාපන/],
    ['sports',/sports|cricket|football|athletics|ක්‍රිකට්|පාපන්දු/]
  ];
  const matches=rules.filter(([,pattern])=>pattern.test(text));
  return matches.length===1?matches[0][0]:'Unclassified';
}

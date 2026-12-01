import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const guides=JSON.parse(readFileSync(new URL('../content/ai-guides.json',import.meta.url),'utf8'));
assert.ok(Array.isArray(guides)&&guides.length>=3,'Expected several useful creator guides');
const slugs=new Set();
const titles=new Set();
for(const g of guides){
  assert.match(g.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/,'Guide slugs must be URL-safe');
  assert.ok(!slugs.has(g.slug),`Duplicate guide slug: ${g.slug}`);
  slugs.add(g.slug);
  assert.ok(typeof g.title==='string'&&g.title.length>=12&&g.title.length<=72,`Bad title: ${g.slug}`);
  assert.ok(!titles.has(g.title.toLowerCase()),`Duplicate SEO title: ${g.title}`);
  titles.add(g.title.toLowerCase());
  assert.ok(typeof g.summary==='string'&&g.summary.length>=55&&g.summary.length<=180,`Bad meta description: ${g.slug}`);
  assert.ok(Array.isArray(g.sections)&&g.sections.length>=2,`Guide has too few sections: ${g.slug}`);
  const headings=new Set();
  let words=0;
  for(const section of g.sections){
    assert.ok(typeof section.heading==='string'&&section.heading.length>=8,`Bad section heading: ${g.slug}`);
    assert.ok(!headings.has(section.heading),`Duplicate section heading: ${g.slug}`);
    headings.add(section.heading);
    assert.ok(Array.isArray(section.paragraphs)&&section.paragraphs.length>=1,`Empty guide section: ${g.slug}`);
    for(const paragraph of section.paragraphs){
      assert.ok(typeof paragraph==='string'&&paragraph.trim().length>=70,`Short content paragraph: ${g.slug}`);
      words+=paragraph.trim().split(/\s+/).length;
    }
  }
  assert.ok(words>=100,`Guide lacks substantive original text: ${g.slug}`);
}
console.log(`Validated ${guides.length} guides, unique slugs, search snippets and substantive sections.`);

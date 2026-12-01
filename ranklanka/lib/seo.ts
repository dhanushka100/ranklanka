import type {Metadata} from 'next';

export const SITE_NAME='RankLanka';
export const SITE_URL=(process.env.NEXT_PUBLIC_SITE_URL||'https://ranklanka.vercel.app').replace(/\/$/,'');
export const SITE_DESCRIPTION='Sri Lankan YouTube creator statistics and sourced directories for websites, universities, apps, entertainment and more. Learn how our lists work.';

export function pageMetadata(
  title:string,description:string,path:string,options:{index?:boolean;type?:'website'|'article'}={}
):Metadata{
  const index=options.index!==false;
  return {
    title,
    description,
    alternates:{canonical:path},
    robots:{index,follow:true},
    openGraph:{
      type:options.type||'website',
      url:path,
      siteName:SITE_NAME,
      title,
      description,
      locale:'en_LK'
    },
    twitter:{card:'summary',title,description}
  };
}

export function structuredData(value:unknown):string{
  // JSON-LD must not allow a less-than sequence to terminate the script element.
  return JSON.stringify(value).replace(/</g,'\\u003c');
}

export function breadcrumbs(items:{name:string;path:string}[]){
  return {
    '@context':'https://schema.org',
    '@type':'BreadcrumbList',
    itemListElement:items.map((item,index)=>({
      '@type':'ListItem',
      position:index+1,
      name:item.name,
      item:SITE_URL+item.path
    }))
  };
}

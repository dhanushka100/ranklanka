import {Analytics} from '@vercel/analytics/next';
import './style.css';
import './mobile-performance.css';
import type {Metadata} from 'next';
import {Shell} from './shell';
import {SITE_DESCRIPTION,SITE_NAME,SITE_URL,structuredData} from '../lib/seo';

export const metadata:Metadata={
  metadataBase:new URL(SITE_URL),
  title:{default:'RankLanka | Sri Lankan YouTube & Directories',template:'%s | RankLanka'},
  description:SITE_DESCRIPTION,
  applicationName:SITE_NAME,
  openGraph:{
    type:'website',siteName:SITE_NAME,locale:'en_LK',
    title:'RankLanka | Sri Lankan YouTube & Directories',
    description:SITE_DESCRIPTION
  },
  twitter:{card:'summary',title:SITE_NAME,description:SITE_DESCRIPTION},
  robots:{index:true,follow:true}
};

const websiteData={
  '@context':'https://schema.org',
  '@type':'WebSite',
  '@id':SITE_URL+'/#website',
  name:SITE_NAME,
  url:SITE_URL+'/',
  description:SITE_DESCRIPTION,
  inLanguage:'en'
};

export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="en" suppressHydrationWarning>
    <body>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:structuredData(websiteData)}}/>
      <Shell>{children}</Shell>
      <Analytics/>
    </body>
  </html>;
}

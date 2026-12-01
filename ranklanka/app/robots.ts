import type {MetadataRoute} from 'next';
import {SITE_URL} from '../lib/seo';

export default function robots():MetadataRoute.Robots{
  return {
    // Do not block pages with noindex metadata: crawlers must be able to see it.
    rules:[{
      userAgent:'*',
      allow:'/',
      disallow:['/api/']
    }],
    sitemap:SITE_URL+'/sitemap.xml'
  };
}

import './style.css';import type {Metadata} from 'next';import {Shell} from './ui';
export const metadata:Metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||'https://ranklanka.vercel.app'),title:{default:'RankLanka | Independent Scoreboard',template:'%s | RankLanka'},description:'Explore Sri Lankan YouTube channel statistics and transparent ranking methodologies.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><Shell>{children}</Shell></body></html>}

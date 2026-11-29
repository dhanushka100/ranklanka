import './style.css';import type {Metadata} from 'next';import {Shell} from './ui';
export const metadata:Metadata={title:{default:'RankLanka | Independent Scoreboard',template:'%s | RankLanka'},description:'Explore transparent illustrative Sri Lankan website rankings.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><Shell>{children}</Shell></body></html>}

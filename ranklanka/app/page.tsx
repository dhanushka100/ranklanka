import {Home} from './ui';import {provider} from '../lib/data';export default function Page(){return <Home rows={provider.list()}/>}

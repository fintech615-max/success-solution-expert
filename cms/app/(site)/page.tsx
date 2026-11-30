import config from '@payload-config'
import { getPayload } from 'payload'
import Demo from './demo'
export const dynamic='force-dynamic'
export default async function Page(){const payload=await getPayload({config});const home=await payload.findGlobal({slug:'homepage',overrideAccess:false});return <Demo headline={String(home.headline||'Home problems. Local solutions.')} intro={String(home.intro||'Connect with independent local professionals.')} slogan={String(home.slogan||'Local Experts. Fast Solutions.')}/>}
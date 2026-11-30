import { buildConfig, type CollectionConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const dir = path.dirname(fileURLToPath(import.meta.url))
const signedIn = ({req}: {req: {user?: unknown}}) => Boolean(req.user)
const restricted = {read:signedIn,create:signedIn,update:signedIn,delete:signedIn}
const Users: CollectionConfig = {slug:'users',auth:true,access:restricted,fields:[]}
const Services: CollectionConfig = {slug:'services',access:restricted,fields:[{name:'name',type:'text',required:true},{name:'description',type:'textarea'},{name:'active',type:'checkbox',defaultValue:false}]}
const Contractors: CollectionConfig = {slug:'contractors',access:restricted,fields:[{name:'businessName',type:'text',required:true},{name:'state',type:'select',options:['FL','GA'],required:true},{name:'verified',type:'checkbox',defaultValue:false}]}
const Customers: CollectionConfig = {slug:'customers',access:restricted,fields:[{name:'displayName',type:'text',required:true}]}
const Jobs: CollectionConfig = {slug:'jobs',access:restricted,fields:[{name:'reference',type:'text',required:true},{name:'service',type:'relationship',relationTo:'services',required:true},{name:'customer',type:'relationship',relationTo:'customers'},{name:'contractor',type:'relationship',relationTo:'contractors'},{name:'status',type:'select',options:['pending','assigned','completed','cancelled'],defaultValue:'pending'},{name:'laborCents',type:'number',min:0},{name:'commissionPercent',type:'number',min:0,max:100,defaultValue:50}]}
if (!process.env.PAYLOAD_SECRET || !process.env.DATABASE_URI) throw new Error('Set PAYLOAD_SECRET and DATABASE_URI')
export default buildConfig({secret:process.env.PAYLOAD_SECRET,admin:{user:'users',importMap:{baseDir:dir}},db:postgresAdapter({pool:{connectionString:process.env.DATABASE_URI}}),collections:[Users,Services,Contractors,Customers,Jobs],globals:[{slug:'homepage',access:{read:()=>true,update:signedIn},fields:[{name:'headline',type:'text',defaultValue:'Home problems. Local solutions.'},{name:'intro',type:'textarea',defaultValue:'Connect with independent local professionals for lockouts, door repairs, plumbing and everyday home maintenance.'},{name:'slogan',type:'text',defaultValue:'Local Experts. Fast Solutions.'}]}],typescript:{outputFile:path.resolve(dir,'payload-types.ts')}})
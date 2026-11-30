import type { CollectionConfig } from 'payload'
const signedIn = ({req}: any) => Boolean(req.user)
const privateAccess = { read: signedIn, create: signedIn, update: signedIn, delete: signedIn }
export const Services: CollectionConfig = {slug:'services',access:privateAccess,fields:[{name:'name',type:'text',required:true},{name:'description',type:'textarea'},{name:'active',type:'checkbox',defaultValue:false}]}
export const Contractors: CollectionConfig = {slug:'contractors',access:privateAccess,fields:[{name:'businessName',type:'text',required:true},{name:'state',type:'select',options:['FL','GA'],required:true},{name:'verified',type:'checkbox',defaultValue:false}]}
export const Jobs: CollectionConfig = {slug:'jobs',access:privateAccess,fields:[{name:'reference',type:'text',required:true},{name:'service',type:'relationship',relationTo:'services',required:true},{name:'contractor',type:'relationship',relationTo:'contractors'},{name:'status',type:'select',options:['pending','assigned','completed','cancelled'],defaultValue:'pending'},{name:'laborCents',type:'number',min:0},{name:'commissionPercent',type:'number',min:0,max:100,defaultValue:50}]}
export const SiteContent: CollectionConfig = {slug:'site-content',access:privateAccess,fields:[{name:'headline',type:'text',required:true},{name:'intro',type:'textarea'},{name:'slogan',type:'text'}]}
// Only administrator accounts may exist in the initial auth collection. Before adding other roles, replace signedIn with explicit role-based authorization.

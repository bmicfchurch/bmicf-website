import {defineField, defineType} from 'sanity'
import {addressFields} from './fields'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({name: 'churchName', title: 'Church name', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'logo', title: 'Church logo', description: 'Upload the official BMICF logo.', type: 'contentImage'}),
    defineField({name: 'address', title: 'Worship address', type: 'object', fields: addressFields}),
    defineField({name: 'phone', title: 'Public phone number', description: 'Leave blank until an official number is confirmed.', type: 'string'}),
    defineField({name: 'email', title: 'Official public email', description: 'Leave blank until an official address is confirmed.', type: 'email'}),
    defineField({name: 'instagramUrl', title: 'Instagram URL', type: 'url', validation: (Rule) => Rule.uri({scheme: ['https']})}),
    defineField({name: 'facebookUrl', title: 'Facebook URL', type: 'url', validation: (Rule) => Rule.uri({scheme: ['https']})}),
  ],
  preview: {prepare: () => ({title: 'Site Settings'})},
})

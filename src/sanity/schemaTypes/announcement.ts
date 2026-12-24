import {defineField, defineType} from 'sanity'

export const announcement = defineType({
  name: 'announcement',
  title: 'Announcement',
  type: 'document',
  fields: [
    defineField({name: 'message', title: 'Announcement message', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'link', title: 'Optional link', type: 'url', validation: (Rule) => Rule.uri({scheme: ['https', 'http'], allowRelative: true})}),
    defineField({name: 'active', title: 'Active', type: 'boolean', initialValue: false}),
    defineField({name: 'startsAt', title: 'Start date and time', description: 'Leave blank to start immediately when active.', type: 'datetime'}),
    defineField({name: 'expiresAt', title: 'Expiration date and time', description: 'Leave blank for no expiration.', type: 'datetime', validation: (Rule) => Rule.custom((value, context) => !value || !context.document?.startsAt || new Date(value).getTime() > new Date(String(context.document.startsAt)).getTime() ? true : 'Expiration must be after the start date.')}),
    defineField({name: 'priority', title: 'Priority', description: 'Higher numbers appear first.', type: 'number', initialValue: 0, validation: (Rule) => Rule.integer()}),
  ],
  preview: {select: {title: 'message', active: 'active'}, prepare: ({title, active}) => ({title, subtitle: active ? 'Active' : 'Inactive'})},
})

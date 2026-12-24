import {defineField, defineType} from 'sanity'

export const staffMember = defineType({
  name: 'staffMember',
  title: 'Staff Member',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'role', title: 'Role', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'portrait', title: 'Portrait', description: 'Optional until an approved portrait is available.', type: 'contentImage'}),
    defineField({name: 'biography', title: 'Biography', type: 'text', rows: 6}),
    defineField({name: 'displayOrder', title: 'Display order', description: 'Lower numbers appear first.', type: 'number', initialValue: 0, validation: (Rule) => Rule.integer().min(0)}),
  ],
  orderings: [{title: 'Display order', name: 'displayOrderAsc', by: [{field: 'displayOrder', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'role', media: 'portrait'}},
})

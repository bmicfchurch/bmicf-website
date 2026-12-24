import {defineField, defineType} from 'sanity'

export const ourChurch = defineType({
  name: 'ourChurch',
  title: 'Our Church',
  type: 'document',
  fields: [
    defineField({name: 'heroHeading', title: 'Hero heading', type: 'string'}),
    defineField({name: 'heroIntroduction', title: 'Hero introduction', type: 'text', rows: 4}),
    defineField({name: 'heroImage', title: 'Hero photograph', type: 'contentImage'}),
    defineField({name: 'history', title: 'Church history', type: 'text', rows: 8}),
    defineField({name: 'historyImage', title: 'History photograph', type: 'contentImage'}),
    defineField({name: 'mission', title: 'Mission', type: 'text', rows: 5}),
    defineField({name: 'vision', title: 'Vision', type: 'text', rows: 5}),
    defineField({name: 'beliefs', title: 'Statement of beliefs', type: 'text', rows: 8}),
    defineField({name: 'beliefCards', title: 'Belief cards', description: 'Short beliefs shown as individual cards.', type: 'array', of: [{type: 'object', name: 'beliefCard', title: 'Belief card', fields: [
      defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
      defineField({name: 'description', title: 'Description', type: 'text', rows: 3, validation: (Rule) => Rule.required()}),
    ], preview: {select: {title: 'title'}}}]}),
    defineField({name: 'generationsHeading', title: 'Generations section heading', type: 'string'}),
    defineField({name: 'generationsDescription', title: 'Generations section text', type: 'text', rows: 5}),
    defineField({name: 'generationsImage', title: 'Church group photograph', type: 'contentImage'}),
    defineField({name: 'joinHeading', title: 'Join Us heading', type: 'string'}),
    defineField({name: 'joinDescription', title: 'Join Us invitation', type: 'text', rows: 4}),
    defineField({name: 'photos', title: 'Supporting photographs', type: 'array', of: [{type: 'contentImage'}]}),
  ],
  preview: {prepare: () => ({title: 'Our Church'})},
})

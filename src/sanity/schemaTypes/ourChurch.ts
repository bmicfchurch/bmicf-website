import {defineField, defineType} from 'sanity'

export const ourChurch = defineType({
  name: 'ourChurch',
  title: 'Our Church',
  type: 'document',
  fields: [
    defineField({name: 'history', title: 'Church history', type: 'text', rows: 8}),
    defineField({name: 'mission', title: 'Mission', type: 'text', rows: 5}),
    defineField({name: 'vision', title: 'Vision', type: 'text', rows: 5}),
    defineField({name: 'beliefs', title: 'Statement of beliefs', type: 'text', rows: 8}),
    defineField({name: 'photos', title: 'Supporting photographs', type: 'array', of: [{type: 'contentImage'}]}),
  ],
  preview: {prepare: () => ({title: 'Our Church'})},
})

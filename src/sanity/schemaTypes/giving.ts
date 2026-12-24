import {defineField, defineType} from 'sanity'

export const giving = defineType({
  name: 'giving',
  title: 'Giving',
  type: 'document',
  fields: [
    defineField({name: 'heroHeading', title: 'Hero heading', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'heroDescription', title: 'Hero description', type: 'text', rows: 3}),
    defineField({name: 'heroImage', title: 'Hero photograph', type: 'contentImage'}),
    defineField({name: 'impactStories', title: 'Donation impact stories', type: 'array', of: [{type: 'object', name: 'impactStory', title: 'Impact story', fields: [
      defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
      defineField({name: 'description', title: 'Description', type: 'text', rows: 4, validation: (Rule) => Rule.required()}),
      defineField({name: 'photo', title: 'Photograph', type: 'contentImage'}),
    ], preview: {select: {title: 'title', media: 'photo'}}}]}),
    defineField({name: 'waysToGive', title: 'Ways to give', type: 'array', of: [{type: 'object', name: 'givingMethod', title: 'Giving method', fields: [
      defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
      defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
    ], preview: {select: {title: 'title'}}}]}),
    defineField({name: 'thankYouMessage', title: 'Thank-you message', type: 'text', rows: 4}),
  ],
  preview: {prepare: () => ({title: 'Giving'})},
})

import {defineField, defineType} from 'sanity'

export const homepage = defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  fields: [
    defineField({name: 'heroHeading', title: 'Hero heading', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'heroDescription', title: 'Hero description', type: 'text', rows: 3}),
    defineField({name: 'heroImage', title: 'Hero photograph', type: 'contentImage'}),
    defineField({name: 'welcomeHeading', title: 'Welcome heading', type: 'string'}),
    defineField({name: 'welcomeMessage', title: 'Welcome message', type: 'text', rows: 5}),
    defineField({name: 'welcomeImage', title: 'Welcome photograph', type: 'contentImage'}),
    defineField({name: 'communityGallery', title: 'Community photo gallery', type: 'array', of: [{type: 'contentImage'}]}),
    defineField({name: 'visitHeading', title: 'Visit section heading', type: 'string'}),
    defineField({name: 'visitDescription', title: 'Visit section description', type: 'text', rows: 3}),
    defineField({name: 'visitImage', title: 'Church building photograph', type: 'contentImage'}),
    defineField({name: 'serviceLanguageNote', title: 'Sunday service language note', type: 'string'}),
    defineField({name: 'sundaySchoolLanguageNote', title: 'Sunday School language note', type: 'string'}),
  ],
  preview: {prepare: () => ({title: 'Homepage'})},
})

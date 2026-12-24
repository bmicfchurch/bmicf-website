import {defineField, defineType} from 'sanity'

export const contentImage = defineType({
  name: 'contentImage',
  title: 'Photograph or image',
  type: 'image',
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternative text',
      description: 'Describe the image for people using screen readers.',
      type: 'string',
      validation: (Rule) => Rule.required().error('Add alternative text for this image.'),
    }),
  ],
})

export const addressFields = [
  defineField({name: 'street', title: 'Street address', type: 'string', validation: (Rule) => Rule.required()}),
  defineField({name: 'city', title: 'City', type: 'string', validation: (Rule) => Rule.required()}),
  defineField({name: 'state', title: 'State', type: 'string', validation: (Rule) => Rule.required()}),
  defineField({name: 'postalCode', title: 'ZIP code', type: 'string', validation: (Rule) => Rule.required()}),
]

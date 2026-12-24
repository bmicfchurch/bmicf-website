import {defineField, defineType} from 'sanity'

export const ministry = defineType({
  name: 'ministry',
  title: 'Service / Ministry',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Service or ministry name', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 5}),
    defineField({name: 'photo', title: 'Photograph', type: 'contentImage'}),
    defineField({name: 'dayOfWeek', title: 'Day of the week', type: 'string', options: {list: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']}}),
    defineField({name: 'startTime', title: 'Start time', description: 'Use 24-hour local time, for example 14:00.', type: 'string', validation: (Rule) => Rule.regex(/^([01]\d|2[0-3]):[0-5]\d$/, {name: 'time', invert: false}).error('Use HH:MM in 24-hour time.')}),
    defineField({name: 'endTime', title: 'End time', description: 'Use 24-hour local time, for example 16:00.', type: 'string', validation: (Rule) => Rule.regex(/^([01]\d|2[0-3]):[0-5]\d$/, {name: 'time', invert: false}).error('Use HH:MM in 24-hour time.')}),
    defineField({name: 'displayOrder', title: 'Display order', description: 'Use 1 for Sunday Worship, 2 for Sunday School, and 3 for Youth Fellowship.', type: 'number', validation: (Rule) => Rule.integer().min(0)}),
    defineField({name: 'visible', title: 'Show on website', type: 'boolean', initialValue: false}),
  ],
  orderings: [{title: 'Display order', name: 'displayOrderAsc', by: [{field: 'displayOrder', direction: 'asc'}]}],
  preview: {select: {title: 'name', day: 'dayOfWeek', media: 'photo', visible: 'visible'}, prepare: ({title, day, media, visible}) => ({title, subtitle: `${day || 'Schedule pending'} · ${visible ? 'Visible' : 'Hidden'}`, media})},
})

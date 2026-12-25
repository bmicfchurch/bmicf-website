import {defineField, defineType} from 'sanity'

export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Event title', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'slug', title: 'URL slug', description: 'Used in the event page URL.', type: 'slug', options: {source: 'title'}, validation: (Rule) => Rule.required()}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 6}),
    defineField({name: 'whatToExpect', title: 'What to expect', description: 'Optional practical details for visitors on the event page.', type: 'text', rows: 5}),
    defineField({name: 'coverImage', title: 'Cover photograph or flyer', type: 'contentImage'}),
    defineField({name: 'gallery', title: 'Event photo gallery', description: 'Optional photographs for the event detail page.', type: 'array', of: [{type: 'contentImage'}]}),
    defineField({name: 'location', title: 'Location', type: 'string'}),
    defineField({name: 'classification', title: 'Event classification', type: 'string', options: {list: [{title: 'Upcoming event', value: 'upcoming'}, {title: 'Annual event', value: 'annual'}], layout: 'radio'}, validation: (Rule) => Rule.required()}),
    defineField({name: 'startAt', title: 'Start date and time', description: 'May be left blank for an annual event with an unconfirmed date.', type: 'datetime', validation: (Rule) => Rule.custom((value, context) => context.document?.classification === 'annual' || value ? true : 'Add a start date for an upcoming event.')}),
    defineField({name: 'endAt', title: 'End date and time', type: 'datetime', validation: (Rule) => Rule.custom((value, context) => !value || !context.document?.startAt || new Date(value).getTime() >= new Date(String(context.document.startAt)).getTime() ? true : 'End date must be after the start date.')}),
    defineField({name: 'featured', title: 'Featured event', type: 'boolean', initialValue: false}),
    defineField({name: 'status', title: 'Event status', type: 'string', options: {list: [{title: 'Scheduled', value: 'scheduled'}, {title: 'Rescheduled', value: 'rescheduled'}, {title: 'Cancelled', value: 'cancelled'}], layout: 'radio'}, initialValue: 'scheduled', validation: (Rule) => Rule.required()}),
    defineField({name: 'scheduleChangeMessage', title: 'Schedule-change message', description: 'Explain a cancellation or reschedule for visitors.', type: 'text', rows: 3, validation: (Rule) => Rule.custom((value, context) => context.document?.status === 'scheduled' || value ? true : 'Explain the schedule change.')}),
  ],
  preview: {select: {title: 'title', classification: 'classification', startAt: 'startAt', status: 'status', media: 'coverImage'}, prepare: ({title, classification, startAt, status, media}) => ({title, subtitle: `${classification === 'annual' ? 'Annual' : 'Upcoming'} · ${startAt ? new Date(startAt).toLocaleDateString() : 'Date pending'} · ${status || 'Scheduled'}`, media})},
})

import {defineField, defineType} from 'sanity'

export const staffRoster = defineType({
  name: 'staffRoster',
  title: 'Staff Roster',
  type: 'document',
  fields: [
    defineField({
      name: 'useCmsRoster',
      title: 'Use CMS staff roster',
      description: 'Publish this setting when the staff roster is managed in Sanity. Local starter portraits will stay hidden even if all staff documents are later removed.',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {prepare: () => ({title: 'Staff Roster'})},
})

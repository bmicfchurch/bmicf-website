import type {StructureResolver} from 'sanity/structure'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem().title('Website Pages').child(S.list().title('Website Pages').items([
        S.listItem().title('Site Settings').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
        S.listItem().title('Homepage').child(S.document().schemaType('homepage').documentId('homepage')),
        S.listItem().title('Our Church').child(S.document().schemaType('ourChurch').documentId('ourChurch')),
        S.listItem().title('Our Staff Roster').child(S.document().schemaType('staffRoster').documentId('staffRoster')),
        S.listItem().title('Giving').child(S.document().schemaType('giving').documentId('giving')),
      ])),
      S.divider(),
      S.listItem().title('People & Ministries').child(S.list().title('People & Ministries').items([
        S.documentTypeListItem('staffMember').title('Staff Members'),
        S.documentTypeListItem('ministry').title('Services & Ministries'),
      ])),
      S.listItem().title('Events & Updates').child(S.list().title('Events & Updates').items([
        S.documentTypeListItem('event').title('Events'),
        S.documentTypeListItem('announcement').title('Announcements'),
      ])),
    ])

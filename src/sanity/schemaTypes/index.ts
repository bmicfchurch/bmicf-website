import { type SchemaTypeDefinition } from 'sanity'
import {announcement} from './announcement'
import {event} from './event'
import {contentImage} from './fields'
import {giving} from './giving'
import {homepage} from './homepage'
import {ministry} from './ministry'
import {ourChurch} from './ourChurch'
import {siteSettings} from './siteSettings'
import {staffMember} from './staffMember'
import {staffRoster} from './staffRoster'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [contentImage, siteSettings, homepage, ourChurch, staffRoster, staffMember, ministry, event, announcement, giving],
}

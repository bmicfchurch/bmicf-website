import type {StaffMember, StaffRoster} from '@/sanity/lib/types';

export type StaffProfile = StaffMember & {fallbackPortrait?: string};

export const staffFallbacks: StaffProfile[] = [
  {_id: 'local-thein-tun-aung', name: 'Thein Tun Aung', group: 'churchLeaders', role: 'Pastor', displayOrder: 1, fallbackPortrait: '/images/staff/church%20leaders/thein%20tun%20aung.jpeg'},
  {_id: 'local-lar-set', name: 'Lar Set', group: 'churchLeaders', role: 'Pastor', displayOrder: 2, fallbackPortrait: '/images/staff/church%20leaders/lar%20set.jpeg'},
  {_id: 'local-ah-hkawn', name: 'Ah Hkawn', group: 'churchLeaders', role: 'Church Leader', displayOrder: 3, fallbackPortrait: '/images/staff/church%20leaders/ah%20hkawn.jpeg'},
  {_id: 'local-aung-howa', name: 'Aung Howa', group: 'churchLeaders', role: 'Church Leader', displayOrder: 4, fallbackPortrait: '/images/staff/church%20leaders/aung%20howa.jpeg'},
  {_id: 'local-aye-mya-ye', name: 'Aye Mya Ye', group: 'churchLeaders', role: 'Church Leader', displayOrder: 5, fallbackPortrait: '/images/staff/church%20leaders/aye%20mya%20ye.jpeg'},
  {_id: 'local-ban-do', name: 'Ban Do', group: 'churchLeaders', role: 'Church Leader', displayOrder: 6, fallbackPortrait: '/images/staff/church%20leaders/ban%20do.jpeg'},
  {_id: 'local-kyaw-thet-naing', name: 'Kyaw Thet Naing', group: 'churchLeaders', role: 'Church Leader', displayOrder: 7, fallbackPortrait: '/images/staff/church%20leaders/kyaw%20thet%20naing.jpeg'},
  {_id: 'local-aung-balat', name: 'Aung Balat', group: 'youthLeaders', role: 'Youth Leader', displayOrder: 1, fallbackPortrait: '/images/staff/youth%20leaders/aung%20balat.jpeg'},
  {_id: 'local-kabar-aung', name: 'Kabar Aung', group: 'youthLeaders', role: 'Youth Leader', displayOrder: 2, fallbackPortrait: '/images/staff/youth%20leaders/kabar%20aung.jpeg'},
  {_id: 'local-kaday-aung', name: 'Kaday Aung', group: 'youthLeaders', role: 'Youth Leader', displayOrder: 3, fallbackPortrait: '/images/staff/youth%20leaders/kaday%20aung.jpeg'},
  {_id: 'local-sonny', name: 'Sonny', group: 'youthLeaders', role: 'Youth Leader', displayOrder: 4, fallbackPortrait: '/images/staff/youth%20leaders/sonny.jpeg'},
  {_id: 'local-yoe-poe', name: 'Yoe Poe', group: 'youthLeaders', role: 'Youth Leader', displayOrder: 5, fallbackPortrait: '/images/staff/youth%20leaders/yoe%20poe.jpeg'},
  {_id: 'local-phoo-zaw', name: 'Phoo Zaw', group: 'sundaySchoolStaff', role: 'Sunday School Teacher', displayOrder: 1, fallbackPortrait: '/images/staff/sunday%20school%20staff/phoo%20zaw.jpeg'},
  {_id: 'local-aye-mya-thwe', name: 'Aye Mya Thwe', group: 'sundaySchoolStaff', role: 'Sunday School Teacher Assistant', displayOrder: 2, fallbackPortrait: '/images/staff/sunday%20school%20staff/aye%20mya%20thwe.jpeg'},
  {_id: 'local-htee-ku', name: 'Htee Ku', group: 'sundaySchoolStaff', role: 'Sunday School Teacher Assistant', displayOrder: 3, fallbackPortrait: '/images/staff/sunday%20school%20staff/htee%20ku.jpeg'},
  {_id: 'local-i-sarah', name: 'I Sarah', group: 'sundaySchoolStaff', role: 'Sunday School Teacher Assistant', displayOrder: 4, fallbackPortrait: '/images/staff/sunday%20school%20staff/i%20sarah.jpeg'},
];

const portraitByName = new Map(staffFallbacks.map((staff) => [staff.name, staff.fallbackPortrait]));

export function withLocalPortrait(staff: StaffMember): StaffProfile {
  return {...staff, fallbackPortrait: portraitByName.get(staff.name)};
}

export function resolveStaffProfiles(cmsStaff: StaffMember[], roster: StaffRoster | null): StaffProfile[] {
  return cmsStaff.length > 0 || roster?.useCmsRoster
    ? cmsStaff.map(withLocalPortrait)
    : staffFallbacks;
}

export interface Player {
  id: string
  name: string
  number: string
  position?: string
  school?: string
  gradYear?: string
  imageUrl?: string
}

export interface Team {
  id: string
  name: string
  ageGroup: string
  headCoach: string
  assistantCoaches?: string[]
  record: string
  description: string
  imageUrl: string
  players: Player[]
  sortOrder?: number
}

export interface Game {
  id: string
  teamId: string
  opponent: string
  date: string
  time: string
  location: string
  homeScore?: number
  awayScore?: number
  isHome: boolean
  type: 'league' | 'tournament'
  tournamentName?: string
  sortOrder?: number
}

export interface Tournament {
  id: string
  name: string
  location: string
  dates: string
  teams: string[]
  status: 'upcoming' | 'active' | 'completed'
  imageUrl?: string
  sortOrder?: number
}

export interface NewsItem {
  id: string
  title: string
  excerpt: string
  date: string
  category: string
  imageUrl?: string
  slug: string
  sortOrder?: number
}

export interface Event {
  id: string
  title: string
  date: string
  time: string
  location: string
  type: 'practice' | 'game' | 'tournament' | 'camp' | 'clinic' | 'tryout'
  sortOrder?: number
}

export interface Camp {
  id: string
  name: string
  dates: string
  time: string
  location: string
  ageGroups: string
  price: string
  description: string
  spotsRemaining: number
  sortOrder?: number
}

export interface Clinic {
  id: string
  name: string
  date: string
  time: string
  location: string
  ageGroups: string
  price: string
  description: string
  sortOrder?: number
}

export interface ProgramHistoryMilestone {
  year: number
  event: string
}

export interface ProgramHistory {
  founded: number
  championships: number
  collegeCommitments: number
  allAmericans: number
  milestones: ProgramHistoryMilestone[]
}

export interface SocialLinks {
  instagram: string
  twitter: string
  facebook: string
  youtube: string
}

export interface HomeStat {
  label: string
  value: string
}

export interface ContactInfo {
  addressLines: string[]
  phone: string
  email: string
}

export interface SiteSettings {
  seasonLabel: string
  homeHeroBadge: string
  homeStats: HomeStat[]
  contactInfo: ContactInfo
}

export interface TryoutDateOption {
  id: string
  ageGroup: string
  date: string
  time: string
  location: string
}

export interface TryoutSettings {
  heroBadge: string
  graduationYears: string[]
  positions: string[]
  tryoutDates: TryoutDateOption[]
  registrationFee: string
}

export const teams: Team[] = [
  {
    id: '2030-gold',
    name: '2030 Gold',
    ageGroup: '2030',
    headCoach: 'Matt Lewandowski',
    assistantCoaches: ['AT Bailey', 'Ed Joffe', 'Steve Mitchell'],
    record: '0-1',
    description: 'Our 2030 Gold squad competes at the AAA level and sets the standard for the new program.',
    imageUrl: '/images/team-2030.jpg',
    sortOrder: 1,
    players: [
      { id: '2030-gold-8', name: 'Andrew Masom', number: '8' },
      { id: '2030-gold-14', name: 'Blake Travelstead', number: '14' },
      { id: '2030-gold-11', name: 'Brody Stein', number: '11' },
      { id: '2030-gold-23', name: 'Burke Whipple', number: '23' },
      { id: '2030-gold-33', name: 'Cameron Wang', number: '33' },
      { id: '2030-gold-43', name: 'Clayton Bessent', number: '43' },
      { id: '2030-gold-99', name: 'Cole Frieman', number: '99' },
      { id: '2030-gold-44', name: 'Dylan Somers', number: '44' },
      { id: '2030-gold-22', name: 'Ethan Lewis', number: '22' },
      { id: '2030-gold-25', name: 'Evan Barbarino', number: '25' },
      { id: '2030-gold-81', name: 'Finn Geller', number: '81' },
      { id: '2030-gold-52', name: 'George Mitchell', number: '52' },
      { id: '2030-gold-21', name: 'Graydon McLoughlin', number: '21' },
      { id: '2030-gold-5', name: 'Hayden Kozlowski', number: '5' },
      { id: '2030-gold-7', name: 'Ian Murray', number: '7' },
      { id: '2030-gold-0', name: 'Jackson DeCosta', number: '0' },
      { id: '2030-gold-32', name: 'James Tropello', number: '32' },
      { id: '2030-gold-6', name: 'John Wischhusen', number: '6' },
      { id: '2030-gold-15', name: 'Julian Swatik', number: '15' },
      { id: '2030-gold-10', name: 'Landon Kenworthy', number: '10' },
      { id: '2030-gold-1', name: 'Mason Smothers', number: '1' },
      { id: '2030-gold-71', name: 'Michael McMenamin', number: '71' },
      { id: '2030-gold-17', name: 'Patrick Joffe', number: '17' },
      { id: '2030-gold-3', name: 'Rory Bell', number: '3' },
      { id: '2030-gold-19', name: 'Tommy Lewandowski', number: '19' },
    ],
  },
  {
    id: '2030-navy',
    name: '2030 Navy',
    ageGroup: '2030',
    headCoach: 'Alex Gibson',
    assistantCoaches: ['Chris Cutillo', 'Chris Kadan'],
    record: '1-0',
    description: 'Our 2030 Navy team competes at the A level with a focus on development, structure, and confidence.',
    imageUrl: '/images/team-2030.jpg',
    sortOrder: 2,
    players: [
      { id: '2030-navy-5', name: 'Ben Ledyard', number: '5' },
      { id: '2030-navy-73', name: 'Cameron Cooke', number: '73' },
      { id: '2030-navy-2', name: 'Case Simms', number: '2' },
      { id: '2030-navy-27', name: 'Charlie Laur', number: '27' },
      { id: '2030-navy-17', name: 'Cubbies Morgan', number: '17' },
      { id: '2030-navy-6', name: 'Dex Bordes', number: '6' },
      { id: '2030-navy-15', name: 'Dylan Messano', number: '15' },
      { id: '2030-navy-21', name: 'Eli Rosen', number: '21' },
      { id: '2030-navy-3', name: 'Ethan Dodge', number: '3' },
      { id: '2030-navy-11', name: 'Jake Gibson', number: '11' },
      { id: '2030-navy-8', name: 'Keon Hall', number: '8' },
      { id: '2030-navy-22', name: 'Leo Kadan', number: '22' },
      { id: '2030-navy-95', name: 'Logan Cutillo', number: '95' },
      { id: '2030-navy-31', name: 'Mason Spealman', number: '31' },
      { id: '2030-navy-14', name: 'Spence Unterschute', number: '14' },
    ],
  },
  {
    id: '2032',
    name: 'Shuckers 2032',
    ageGroup: '2032',
    headCoach: 'Alex Breschi',
    assistantCoaches: ['Wes Bollinger', 'Kevin Ellington'],
    record: '0-1',
    description: 'Our 2032 team competes at the AA level and is building the foundation of the program with high-energy development.',
    imageUrl: '/images/team-2032.jpg',
    sortOrder: 3,
    players: [],
  },
]

export const games: Game[] = [
  { id: 'g1', teamId: '2030-gold', opponent: 'Zingos Black', date: '2026-03-22', time: 'Final', location: 'Troy Park - Field 3', homeScore: 1, awayScore: 10, isHome: true, type: 'league', sortOrder: 1 },
  { id: 'g10', teamId: '2030-gold', opponent: 'VLC', date: '2026-03-29', time: '8:00 AM EDT', location: 'Troy Park - Field 3', isHome: false, type: 'league', sortOrder: 10 },
  { id: 'g11', teamId: '2030-gold', opponent: 'Predators Red', date: '2026-04-12', time: '2:00 PM EDT', location: 'Cedar Lane Park WEST - Field 6', isHome: true, type: 'league', sortOrder: 11 },
  { id: 'g12', teamId: '2030-gold', opponent: 'Fallston', date: '2026-04-19', time: '2:00 PM EDT', location: 'Troy Park - Field 4', isHome: true, type: 'league', sortOrder: 12 },
  { id: 'g13', teamId: '2030-gold', opponent: 'HLC', date: '2026-04-26', time: '5:00 PM EDT', location: 'Troy Park - Field 3', isHome: false, type: 'league', sortOrder: 13 },
  { id: 'g14', teamId: '2030-gold', opponent: 'DC Express Black', date: '2026-05-03', time: '3:30 PM EDT', location: 'Troy Park - Field 4', isHome: true, type: 'league', sortOrder: 14 },
  { id: 'g15', teamId: '2030-gold', opponent: 'Wolfpack', date: '2026-05-10', time: '2:00 PM EDT', location: 'Troy Park - Field 2', isHome: false, type: 'league', sortOrder: 15 },
  { id: 'g2', teamId: '2030-navy', opponent: 'Madlax DMV', date: '2026-03-22', time: 'Final', location: 'Cedar Lane Park WEST - Field 6', homeScore: 18, awayScore: 10, isHome: true, type: 'league', sortOrder: 2 },
  { id: 'g3', teamId: '2030-navy', opponent: 'True Baltimore', date: '2026-03-29', time: '8:00 AM EDT', location: 'Howard High School', isHome: false, type: 'league', sortOrder: 3 },
  { id: 'g4', teamId: '2030-navy', opponent: 'MDLL Select South', date: '2026-04-12', time: '5:00 PM EDT', location: 'Troy Park - Field 4', isHome: false, type: 'league', sortOrder: 4 },
  { id: 'g5', teamId: '2030-navy', opponent: 'Next Level Red', date: '2026-04-19', time: '3:30 PM EDT', location: 'Howard High School', isHome: false, type: 'league', sortOrder: 5 },
  { id: 'g6', teamId: '2030-navy', opponent: 'True Chesapeake', date: '2026-04-26', time: '6:30 PM EDT', location: 'Blandair Park - Field 3', isHome: true, type: 'league', sortOrder: 6 },
  { id: 'g7', teamId: '2030-navy', opponent: 'Blue Claws', date: '2026-05-03', time: '6:30 PM EDT', location: 'Blandair Park - Field 3', isHome: true, type: 'league', sortOrder: 7 },
  { id: 'g8', teamId: '2030-navy', opponent: 'HoCo', date: '2026-05-10', time: '3:30 PM EDT', location: 'Cedar Lane Park WEST - Field 6', isHome: false, type: 'league', sortOrder: 8 },
  { id: 'g9', teamId: '2032', opponent: 'HoCo', date: '2026-03-22', time: 'Final', location: 'Blandair Park - Field 1', homeScore: 11, awayScore: 8, isHome: false, type: 'league', sortOrder: 9 },
  { id: 'g16', teamId: '2032', opponent: 'Legends', date: '2026-03-29', time: '8:00 AM EDT', location: 'Cedar Lane Park WEST - Field 6', isHome: true, type: 'league', sortOrder: 16 },
  { id: 'g17', teamId: '2032', opponent: 'Madlax DMV', date: '2026-04-12', time: '8:00 AM EDT', location: 'Troy Park - Field 3', isHome: false, type: 'league', sortOrder: 17 },
  { id: 'g18', teamId: '2032', opponent: 'True NoVa Black', date: '2026-04-19', time: '9:30 AM EDT', location: 'Blandair Park - Field 2', isHome: true, type: 'league', sortOrder: 18 },
  { id: 'g19', teamId: '2032', opponent: 'MD Mayhem', date: '2026-04-26', time: '8:00 AM EDT', location: 'Blandair Park - Field 3', isHome: true, type: 'league', sortOrder: 19 },
  { id: 'g20', teamId: '2032', opponent: 'South Carroll Select', date: '2026-05-03', time: '2:00 PM EDT', location: 'Blandair Park - Field 2', isHome: true, type: 'league', sortOrder: 20 },
  { id: 'g21', teamId: '2032', opponent: 'Clippers Red', date: '2026-05-10', time: '9:30 AM EDT', location: 'Blandair Park - Field 2', isHome: false, type: 'league', sortOrder: 21 },
]

export const tournaments: Tournament[] = [
  {
    id: 't1',
    name: 'Aloha Cup',
    location: 'Howard County, MD',
    dates: 'May 30-31, 2026',
    teams: ['2030-gold', '2030-navy', '2032'],
    status: 'upcoming',
    sortOrder: 1,
  },
  {
    id: 't2',
    name: 'Keystone Cup',
    location: 'Gettysburg, PA',
    dates: 'June 13-14, 2026',
    teams: ['2030-navy'],
    status: 'upcoming',
    sortOrder: 2,
  },
  {
    id: 't3',
    name: 'Victory Summer Cup',
    location: 'West Chester, PA',
    dates: 'June 20-21, 2026',
    teams: ['2030-gold', '2032'],
    status: 'upcoming',
    sortOrder: 3,
  },
  {
    id: 't4',
    name: 'NXT Meltdown',
    location: 'Downingtown, PA',
    dates: 'June 27-28, 2026',
    teams: ['2030-gold', '2030-navy', '2032'],
    status: 'upcoming',
    sortOrder: 4,
  },
]

export const news: NewsItem[] = [
  {
    id: 'n1',
    title: 'Shuckers Launches with Three Club Teams',
    excerpt: 'The new program opens with three club teams: 2030 Gold at AAA, 2030 Navy at A, and 2032 at AA.',
    date: '2026-03-20',
    category: 'Team News',
    slug: 'program-launches-with-three-teams',
    sortOrder: 1,
  },
  {
    id: 'n2',
    title: 'Summer Camp Registration Now Open',
    excerpt: 'Register now for our club summer training camps. Limited spots available for each session.',
    date: '2026-03-18',
    category: 'Camps',
    slug: 'summer-camp-registration',
    sortOrder: 2,
  },
  {
    id: 'n3',
    title: '2030 Navy Opens the Season with a Win',
    excerpt: '2030 Navy started the spring 1-0 and set the tone for the new program with a disciplined team performance.',
    date: '2026-03-15',
    category: 'Scores',
    slug: '2030-navy-opens-with-win',
    sortOrder: 3,
  },
  {
    id: 'n4',
    title: 'Spring Tryouts Announced',
    excerpt: 'Tryout sessions are now posted for the 2030 and 2032 age groups as the program continues to build.',
    date: '2026-03-10',
    category: 'Tryouts',
    slug: 'spring-tryouts-announced',
    sortOrder: 4,
  },
  {
    id: 'n5',
    title: 'New Partnership with Top Equipment Brand',
    excerpt: 'Shuckers Lacrosse announces exclusive partnership to provide players with premium gear.',
    date: '2026-03-05',
    category: 'Announcements',
    slug: 'equipment-partnership',
    sortOrder: 5,
  },
]

export const events: Event[] = [
  { id: 'e3', title: 'Spring Shootout Tournament', date: '2026-03-28', time: '8:00 AM', location: 'Denver, CO', type: 'tournament', sortOrder: 3 },
  { id: 'e4', title: 'Spring Clinic - Beginners', date: '2026-04-05', time: '9:00 AM', location: 'Training Center', type: 'clinic', sortOrder: 4 },
  { id: 'e5', title: '2026 Spring Tryouts', date: '2026-04-15', time: '5:00 PM', location: 'Loyola Blakefield Connor Field', type: 'tryout', sortOrder: 5 },
  { id: 'e6', title: 'Summer Camp Session 1', date: '2026-06-15', time: '9:00 AM', location: 'Club Training Facility', type: 'camp', sortOrder: 6 },
]

export const camps: Camp[] = [
  {
    id: 'c1',
    name: 'Club Skills Camp - Session 1',
    dates: 'June 15-19, 2026',
    time: '9:00 AM - 3:00 PM',
    location: 'Club Training Facility',
    ageGroups: 'Grades 5-8',
    price: '$450',
    description: 'Intensive skills development camp focusing on stick skills, shooting, and game IQ. Led by college coaches and professional players.',
    spotsRemaining: 12,
    sortOrder: 1,
  },
  {
    id: 'c2',
    name: 'Club Skills Camp - Session 2',
    dates: 'June 22-26, 2026',
    time: '9:00 AM - 3:00 PM',
    location: 'Club Training Facility',
    ageGroups: 'Grades 5-8',
    price: '$450',
    description: 'Intensive skills development camp focusing on stick skills, shooting, and game IQ. Led by college coaches and professional players.',
    spotsRemaining: 8,
    sortOrder: 2,
  },
  {
    id: 'c3',
    name: 'High School Prospect Camp',
    dates: 'July 10-13, 2026',
    time: '9:00 AM - 4:00 PM',
    location: 'University Athletic Complex',
    ageGroups: 'Grades 9-12',
    price: '$595',
    description: 'College exposure camp with recruiting guidance. Includes film sessions, college panel discussions, and competitive play.',
    spotsRemaining: 20,
    sortOrder: 3,
  },
  {
    id: 'c4',
    name: 'Goalie Academy',
    dates: 'July 20-22, 2026',
    time: '9:00 AM - 2:00 PM',
    location: 'Club Training Facility',
    ageGroups: 'All Ages',
    price: '$325',
    description: 'Specialized training for goalies at all levels. Focus on positioning, clearing, and mental preparation.',
    spotsRemaining: 6,
    sortOrder: 4,
  },
]

export const clinics: Clinic[] = [
  {
    id: 'cl1',
    name: 'Beginner Lacrosse Clinic',
    date: 'April 5, 2026',
    time: '9:00 AM - 12:00 PM',
    location: 'Training Center',
    ageGroups: 'Grades 2-5',
    price: '$75',
    description: 'Introduction to lacrosse for new players. Learn basic stick skills, rules, and game fundamentals.',
    sortOrder: 1,
  },
  {
    id: 'cl2',
    name: 'Shooting Clinic',
    date: 'April 12, 2026',
    time: '1:00 PM - 4:00 PM',
    location: 'Loyola Blakefield Connor Field',
    ageGroups: 'Grades 5-12',
    price: '$95',
    description: 'Master shooting techniques with our specialized coaches. Work on accuracy, power, and quick release.',
    sortOrder: 2,
  },
  {
    id: 'cl3',
    name: 'Defensive Skills Clinic',
    date: 'April 19, 2026',
    time: '10:00 AM - 1:00 PM',
    location: 'Loyola Blakefield Connor Field',
    ageGroups: 'Grades 6-12',
    price: '$95',
    description: 'Improve your defensive game with footwork, body positioning, and stick checks training.',
    sortOrder: 3,
  },
]

export const programHistory: ProgramHistory = {
  founded: 2018,
  championships: 12,
  collegeCommitments: 45,
  allAmericans: 8,
  milestones: [
    { year: 2018, event: 'Shuckers Lacrosse founded with two teams' },
    { year: 2019, event: 'First regional championship win' },
    { year: 2020, event: 'Expanded to four age groups' },
    { year: 2021, event: 'First D1 college commitment' },
    { year: 2022, event: 'National tournament appearance' },
    { year: 2023, event: 'Three players named All-American' },
    { year: 2024, event: 'New training facility opened' },
    { year: 2025, event: 'Record 15 college commitments' },
    { year: 2026, event: 'Program launches with 2030 Gold, 2030 Navy, and 2032' },
  ],
}

export const socialLinks: SocialLinks = {
  instagram: 'https://instagram.com/shuckerslacrosse',
  twitter: 'https://twitter.com/shuckerslax',
  facebook: 'https://facebook.com/shuckerslacrosse',
  youtube: 'https://youtube.com/@shuckerslacrosse',
}

export const siteSettings: SiteSettings = {
  seasonLabel: '2026 Season',
  homeHeroBadge: '2026 Spring Season Now Open',
  homeStats: [],
  contactInfo: {
    addressLines: ['123 Championship Way', 'Sports City, ST 12345'],
    phone: '(555) 123-4567',
    email: 'info@shuckerslacrosse.com',
  },
}

export const tryoutSettings: TryoutSettings = {
  heroBadge: 'Spring 2026 Tryouts',
  graduationYears: ['2030', '2031', '2032', '2033'],
  positions: ['Attack', 'Midfield', 'Defense', 'LSM', 'Goalie', 'Not Sure / Multiple'],
  tryoutDates: [
    {
      id: '1',
      ageGroup: '2030 Gold & 2030 Navy',
      date: 'April 15, 2026',
      time: '5:00 PM - 7:00 PM',
      location: 'Loyola Blakefield Connor Field',
    },
    {
      id: '2',
      ageGroup: '2032',
      date: 'April 16, 2026',
      time: '5:00 PM - 7:00 PM',
      location: 'Loyola Blakefield Connor Field',
    },
    {
      id: '3',
      ageGroup: '2030 & 2032 Makeup',
      date: 'April 20, 2026',
      time: '10:00 AM - 12:00 PM',
      location: 'Loyola Blakefield Connor Field',
    },
  ],
  registrationFee: '$50',
}

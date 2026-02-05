
import { FestSettings, Team, Game, Point, EventSchedule } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImg = (id: string) => PlaceHolderImages.find(i => i.id === id)?.imageUrl || '';

export const INITIAL_SETTINGS: FestSettings = {
  collegeName: "Vibrant University",
  collegeLogo: findImg('college-logo'),
  festLogo: findImg('fest-logo'),
  eventName: "Euphoria 2024",
  backgroundImage: findImg('fest-hero'),
  bgBlur: true,
  aboutUs: "Celebrating excellence and creativity in every student.",
  instagram: "@vibrant_euphoria",
  contactUs: "fest@vibrant.edu"
};

export const INITIAL_TEAMS: Team[] = [
  { id: '1', name: 'Alpha Warriors', captain: 'John Doe', viceCaptain: 'Jane Smith', logo: findImg('team-logo'), color: '#9400D3' },
  { id: '2', name: 'Beta Blazers', captain: 'Mike Ross', viceCaptain: 'Rachel Zane', logo: findImg('team-logo'), color: '#4B0082' },
  { id: '3', name: 'Gamma Giants', captain: 'Harvey Specter', viceCaptain: 'Donna Paulsen', logo: findImg('team-logo'), color: '#8A2BE2' },
  { id: '4', name: 'Delta Dragons', captain: 'Louis Litt', viceCaptain: 'Sheila Sazs', logo: findImg('team-logo'), color: '#9932CC' },
];

export const INITIAL_GAMES: Game[] = [
  { id: 'g1', name: 'Basketball' },
  { id: 'g2', name: 'Football' },
  { id: 'g3', name: 'Volleyball' },
];

export const INITIAL_POINTS: Point[] = INITIAL_TEAMS.flatMap(t => 
  INITIAL_GAMES.map(g => ({ teamId: t.id, gameId: g.id, value: 0 }))
);

export const INITIAL_SCHEDULE: EventSchedule[] = [
  { id: 'e1', date: '2024-10-20', time: '10:00', description: 'Inauguration Ceremony' },
  { id: 'e2', date: '2024-10-20', time: '14:00', description: 'Cultural Performances' },
  { id: 'e3', date: '2024-10-21', time: '09:00', description: 'Sports Finals' },
];

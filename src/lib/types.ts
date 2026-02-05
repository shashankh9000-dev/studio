
export interface Team {
  id: string;
  name: string;
  captain: string;
  viceCaptain: string;
  logo: string;
  color: string;
}

export interface Game {
  id: string;
  name: string;
}

export interface Point {
  teamId: string;
  gameId: string;
  value: number;
}

export interface EventSchedule {
  id: string;
  date: string;
  time: string;
  description: string;
}

export interface FestSettings {
  collegeName: string;
  collegeLogo: string;
  festLogo: string;
  eventName: string;
  backgroundImage: string;
  bgBlur: boolean;
  aboutUs: string;
  instagram: string;
  contactUs: string;
}

export interface UserState {
  email: string | null;
  isAdmin: boolean;
}

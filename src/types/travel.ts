export type MascotId = 'sparky' | 'dash' | 'bugdroid' | 'pegman' | 'dino' | 'gopher';

export type VibeTag = 'foodie' | 'scenic' | 'culture' | 'chill' | 'adventure';

export type SilhouetteType =
  | 'temples'
  | 'coastal'
  | 'nordic'
  | 'europe'
  | 'desert'
  | 'mountains'
  | 'neon';

export type TimeSlot = 'Morning' | 'Afternoon' | 'Golden Hour' | 'Evening';

export type StopCategory =
  | 'landmark'
  | 'food'
  | 'hidden-gem'
  | 'nature'
  | 'transit'
  | 'culture';

export interface MascotProfile {
  id: MascotId;
  name: string;
  role: string;
  badgeColor: string;
  accentHex: string;
  bgTint: string;
  tagline: string;
  specialty: VibeTag;
  introSpeech: string;
  isCoreTrio?: boolean;
}

export interface TopSpot {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  panoramaUrl?: string;
  description: string;
  locationBadge: string;
}

export interface TravelStop {
  id: string;
  title: string;
  timeSlot: TimeSlot;
  duration: string;
  category: StopCategory;
  description: string;
  mascotTip: string;
  recommendedBy: MascotId;
  transitNote: string;
  /** Normalized 0..100 coordinates inside the parallax destination canvas */
  sceneX: number;
  sceneY: number;
  neighborhood: string;
  alternatives?: Omit<TravelStop, 'id' | 'alternatives'>[];
}

export interface TravelDay {
  dayNumber: number;
  themeTitle: string;
  summary: string;
  stops: TravelStop[];
}

export interface DestinationTheme {
  skyTop: string;
  skyBottom: string;
  hillFar: string;
  hillMid: string;
  accent: string;
  sunColor: string;
  silhouette: SilhouetteType;
}

export interface DestinationPreset {
  id: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  emoji: string;
  tagline: string;
  defaultDays: number;
  vibes: VibeTag[];
  bestMascot: MascotId;
  heroImage: string;
  panoramaImage: string;
  topSpots: TopSpot[];
  theme: DestinationTheme;
  packingTips: string[];
  localPhrase: { phrase: string; meaning: string };
  days: TravelDay[];
}

export interface TripPlan {
  id: string;
  title: string;
  rawPrompt: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  emoji: string;
  daysCount: number;
  vibes: VibeTag[];
  activeMascot: MascotId;
  heroImage: string;
  panoramaImage: string;
  topSpots: TopSpot[];
  theme: DestinationTheme;
  packingTips: string[];
  localPhrase: { phrase: string; meaning: string };
  days: TravelDay[];
  createdAt: number;
  isAiGenerated?: boolean;
}

export type AppStage =
  | 'intro'
  | 'search'
  | 'exploring'
  | 'welcome'
  | 'discover'
  | 'plan'
  | 'explore360'
  | 'celebrate'
  | 'finale';

import { DESTINATION_PRESETS } from '../data/destinations';
import { MASCOTS } from '../data/mascots';
import type {
  DestinationPreset,
  DestinationTheme,
  MascotId,
  SilhouetteType,
  TopSpot,
  TravelDay,
  TravelStop,
  TripPlan,
  VibeTag,
} from '../types/travel';

interface CityCoords {
  city: string;
  country: string;
  lat: number;
  lng: number;
  emoji: string;
  silhouette: SilhouetteType;
  theme: DestinationTheme;
}

const WORLD_CITY_LOOKUP: CityCoords[] = [
  {
    city: 'Tokyo',
    country: 'Japan',
    lat: 35.6762,
    lng: 139.6503,
    emoji: '🗼',
    silhouette: 'neon',
    theme: {
      skyTop: '#161C3B',
      skyBottom: '#F7C2D0',
      hillFar: '#5D5D9B',
      hillMid: '#2D305E',
      accent: '#EA4335',
      sunColor: '#FDA4AF',
      silhouette: 'neon',
    },
  },
  {
    city: 'Santorini',
    country: 'Greece',
    lat: 36.3932,
    lng: 25.4615,
    emoji: '🐚',
    silhouette: 'coastal',
    theme: {
      skyTop: '#1D5FA8',
      skyBottom: '#FFF1D0',
      hillFar: '#7AAAE0',
      hillMid: '#376FA8',
      accent: '#4285F4',
      sunColor: '#FDE68A',
      silhouette: 'coastal',
    },
  },
  {
    city: 'Bali',
    country: 'Indonesia',
    lat: -8.3405,
    lng: 115.092,
    emoji: '🌴',
    silhouette: 'temples',
    theme: {
      skyTop: '#174B45',
      skyBottom: '#FCE2B6',
      hillFar: '#5BA890',
      hillMid: '#2D6B59',
      accent: '#34A853',
      sunColor: '#FBBF24',
      silhouette: 'temples',
    },
  },
  {
    city: 'New York',
    country: 'USA',
    lat: 40.7128,
    lng: -74.006,
    emoji: '🗽',
    silhouette: 'neon',
    theme: {
      skyTop: '#1E293B',
      skyBottom: '#FCD5B5',
      hillFar: '#64748B',
      hillMid: '#334155',
      accent: '#FBBC04',
      sunColor: '#FDBA74',
      silhouette: 'neon',
    },
  },
  {
    city: 'London',
    country: 'United Kingdom',
    lat: 51.5072,
    lng: -0.1276,
    emoji: '🎡',
    silhouette: 'europe',
    theme: {
      skyTop: '#293B5F',
      skyBottom: '#E6E9F0',
      hillFar: '#7B8FA1',
      hillMid: '#47597E',
      accent: '#EA4335',
      sunColor: '#FDE68A',
      silhouette: 'europe',
    },
  },
  {
    city: 'Rome',
    country: 'Italy',
    lat: 41.9028,
    lng: 12.4964,
    emoji: '🏛️',
    silhouette: 'europe',
    theme: {
      skyTop: '#4A2B36',
      skyBottom: '#FCE1B6',
      hillFar: '#D48A6A',
      hillMid: '#8F4D3E',
      accent: '#EA4335',
      sunColor: '#FBBF24',
      silhouette: 'europe',
    },
  },
  {
    city: 'Barcelona',
    country: 'Spain',
    lat: 41.3874,
    lng: 2.1686,
    emoji: '🌞',
    silhouette: 'coastal',
    theme: {
      skyTop: '#244C82',
      skyBottom: '#FFE0B5',
      hillFar: '#E09B6B',
      hillMid: '#A65638',
      accent: '#FBBC04',
      sunColor: '#FFD166',
      silhouette: 'coastal',
    },
  },
  {
    city: 'Bangkok',
    country: 'Thailand',
    lat: 13.7563,
    lng: 100.5018,
    emoji: '🛶',
    silhouette: 'temples',
    theme: {
      skyTop: '#2C214A',
      skyBottom: '#FFD6A5',
      hillFar: '#A36B9E',
      hillMid: '#5E3B6E',
      accent: '#FBBC04',
      sunColor: '#FF9E64',
      silhouette: 'temples',
    },
  },
  {
    city: 'Sydney',
    country: 'Australia',
    lat: -33.8688,
    lng: 151.2093,
    emoji: '⛵',
    silhouette: 'coastal',
    theme: {
      skyTop: '#16528E',
      skyBottom: '#DDF3FF',
      hillFar: '#5FA8D3',
      hillMid: '#246A9E',
      accent: '#4285F4',
      sunColor: '#FDE68A',
      silhouette: 'coastal',
    },
  },
  {
    city: 'Cairo',
    country: 'Egypt',
    lat: 30.0444,
    lng: 31.2357,
    emoji: '🐪',
    silhouette: 'desert',
    theme: {
      skyTop: '#522923',
      skyBottom: '#FDE1A9',
      hillFar: '#D6945A',
      hillMid: '#965A32',
      accent: '#FBBC04',
      sunColor: '#F59E0B',
      silhouette: 'desert',
    },
  },
  {
    city: 'Banff',
    country: 'Canada',
    lat: 51.1784,
    lng: -115.5708,
    emoji: '🏔️',
    silhouette: 'mountains',
    theme: {
      skyTop: '#163D5C',
      skyBottom: '#C7EFE6',
      hillFar: '#5D98A8',
      hillMid: '#2B5E6E',
      accent: '#34A853',
      sunColor: '#FDE68A',
      silhouette: 'mountains',
    },
  },
  {
    city: 'Cape Town',
    country: 'South Africa',
    lat: -33.9249,
    lng: 18.4241,
    emoji: '🌊',
    silhouette: 'mountains',
    theme: {
      skyTop: '#1D446E',
      skyBottom: '#FDE2C4',
      hillFar: '#6C94B5',
      hillMid: '#365878',
      accent: '#4285F4',
      sunColor: '#FBBF24',
      silhouette: 'mountains',
    },
  },
];

function extractDaysCount(prompt: string, fallback = 3): number {
  const dayMatch = prompt.match(/(\d+)\s*(?:days?|nights?|d\b)/i);
  if (dayMatch) {
    const num = Number.parseInt(dayMatch[1], 10);
    if (num >= 1 && num <= 7) return num;
  }
  if (/weekend/i.test(prompt)) return 2;
  if (/week\b/i.test(prompt)) return 5;
  return fallback;
}

function extractVibes(prompt: string): VibeTag[] {
  const lower = prompt.toLowerCase();
  const vibes: VibeTag[] = [];
  if (/food|ramen|eat|cafe|coffee|bakery|taco|market|street food|pasta|wine|tea/.test(lower)) {
    vibes.push('foodie');
  }
  if (/view|sunset|photo|scenic|ocean|cliff|beach|lake|mountain|aurora/.test(lower)) {
    vibes.push('scenic');
  }
  if (/temple|museum|art|history|culture|palace|shrine|architecture|market/.test(lower)) {
    vibes.push('culture');
  }
  if (/chill|slow|relax|cozy|spa|stroll|lazy|calm/.test(lower)) {
    vibes.push('chill');
  }
  if (/hike|trail|adventure|kayak|surf|trek|hidden|explore|offbeat/.test(lower)) {
    vibes.push('adventure');
  }
  return vibes.length > 0 ? vibes : ['scenic', 'foodie', 'culture'];
}

function pickBestMascot(vibes: VibeTag[], preferred?: MascotId): MascotId {
  if (preferred) return preferred;
  const primary = vibes[0];
  if (primary === 'foodie') return 'gopher';
  if (primary === 'adventure') return 'dino';
  if (primary === 'chill') return 'dash';
  if (primary === 'culture') return 'bugdroid';
  return 'sparky';
}

function padDays(baseDays: TravelDay[], targetCount: number, city: string, mascot: MascotId): TravelDay[] {
  const result = baseDays.slice(0, targetCount).map((d, idx) => ({
    ...d,
    dayNumber: idx + 1,
    stops: d.stops.map((s) => ({ ...s })),
  }));

  const bonusThemes = [
    {
      themeTitle: 'Slow Neighborhood Wandering',
      summary: `Unscripted cafés, local markets & sunset viewpoints around ${city}.`,
      stops: [
        {
          id: `${city}-extra-1-${Date.now()}`,
          title: `${city} Morning Artisan Market`,
          timeSlot: 'Morning' as const,
          duration: '1.5h',
          category: 'food' as const,
          description: `Follow locals to fresh morning pastries, seasonal fruit & handmade crafts in ${city}.`,
          mascotTip: 'Arrive around 9:30 AM when stalls are freshly stacked and relaxed.',
          recommendedBy: 'gopher' as const,
          transitNote: 'Easy morning stroll or neighborhood tram',
          sceneX: 25,
          sceneY: 58,
          neighborhood: 'Old Quarter',
        },
        {
          id: `${city}-extra-2-${Date.now()}`,
          title: `Hidden Park & Panorama Trail`,
          timeSlot: 'Afternoon' as const,
          duration: '2h',
          category: 'hidden-gem' as const,
          description: `Duck off the main avenue into leafy walkways and quiet lookouts loved by residents.`,
          mascotTip: `${MASCOTS[mascot].name} says: bring a warm drink and enjoy zero rush!`,
          recommendedBy: 'dino' as const,
          transitNote: '15 min leafy walk',
          sceneX: 56,
          sceneY: 50,
          neighborhood: 'Hillside',
        },
        {
          id: `${city}-extra-3-${Date.now()}`,
          title: `Golden Hour Rooftop Farewell`,
          timeSlot: 'Golden Hour' as const,
          duration: '1.5h',
          category: 'landmark' as const,
          description: `Watch ${city} glow amber from an open-air terrace as evening lights flicker on.`,
          mascotTip: 'Great moment to snap a trip postcard photo!',
          recommendedBy: 'pegman' as const,
          transitNote: 'Short hop before dinner',
          sceneX: 82,
          sceneY: 46,
          neighborhood: 'Skyline District',
        },
      ],
    },
    {
      themeTitle: 'Side-Streets & Sunset Flavors',
      summary: `Discover tucked-away galleries, local flavors & relaxed evening vibes in ${city}.`,
      stops: [
        {
          id: `${city}-extra2-1-${Date.now()}`,
          title: `Indie Gallery & Espresso Bar`,
          timeSlot: 'Morning' as const,
          duration: '1.5h',
          category: 'culture' as const,
          description: `Start late with specialty coffee surrounded by local design studios in ${city}.`,
          mascotTip: 'Ask the barista for their favorite neighborhood lunch spot.',
          recommendedBy: 'bugdroid' as const,
          transitNote: '10 min neighborhood walk',
          sceneX: 28,
          sceneY: 60,
          neighborhood: 'Arts District',
        },
        {
          id: `${city}-extra2-2-${Date.now()}`,
          title: `Twilight Waterfront Promenade`,
          timeSlot: 'Evening' as const,
          duration: '2h',
          category: 'nature' as const,
          description: `Breezy twilight stroll with street music and signature local dinner dishes.`,
          mascotTip: 'Dash approves this smooth, scenic wrap-up!',
          recommendedBy: 'dash' as const,
          transitNote: 'Direct waterfront loop',
          sceneX: 74,
          sceneY: 64,
          neighborhood: 'Waterfront',
        },
      ],
    },
  ];

  let extraIndex = 0;
  while (result.length < targetCount) {
    const template = bonusThemes[extraIndex % bonusThemes.length];
    const dayNum = result.length + 1;
    result.push({
      dayNumber: dayNum,
      themeTitle: template.themeTitle,
      summary: template.summary,
      stops: template.stops.map((s, sIdx) => ({
        ...s,
        id: `${city.toLowerCase().replace(/\s+/g, '-')}-d${dayNum}-${sIdx}`,
      })),
    });
    extraIndex += 1;
  }

  return result;
}

function buildDynamicCityDays(city: string, daysCount: number, vibes: VibeTag[], mascot: MascotId): TravelDay[] {
  const isFoodie = vibes.includes('foodie');
  const firstDays: TravelDay[] = [
    {
      dayNumber: 1,
      themeTitle: `${city} Highlights & First Bites`,
      summary: `Get your bearings in ${city} with iconic landmarks, local food & golden hour vistas.`,
      stops: [
        {
          id: `dyn-1-1`,
          title: `${city} Historic Heart Walk`,
          timeSlot: 'Morning',
          duration: '2h',
          category: 'landmark',
          description: `Explore the iconic plazas, historic architecture & morning energy of central ${city}.`,
          mascotTip: 'Start around 8:30 AM for soft light and uncrowded street views.',
          recommendedBy: 'pegman',
          transitNote: 'Easy central walking loop',
          sceneX: 22,
          sceneY: 54,
          neighborhood: 'Historic Center',
          alternatives: [
            {
              title: `${city} Secret Courtyard Walk`,
              timeSlot: 'Morning',
              duration: '1.5h',
              category: 'hidden-gem',
              description: `Skip the main square and wander quiet side alleys full of street art and greenery.`,
              mascotTip: 'Chrome Dino’s favorite quiet shortcut!',
              recommendedBy: 'dino',
              transitNote: '2 blocks off the main boulevard',
              sceneX: 26,
              sceneY: 58,
              neighborhood: 'Backstreets',
            },
          ],
        },
        {
          id: `dyn-1-2`,
          title: isFoodie ? `${city} Signature Street Food Crawl` : `Neighborhood Café & Market Lunch`,
          timeSlot: 'Afternoon',
          duration: '1.5h',
          category: 'food',
          description: `Sample beloved regional specialties, fresh pastries & buzzing local market counters.`,
          mascotTip: 'Go Gopher tip: pick stalls where locals are lining up!',
          recommendedBy: 'gopher',
          transitNote: '10 min walk or quick transit hop',
          sceneX: 52,
          sceneY: 64,
          neighborhood: 'Market Quarter',
        },
        {
          id: `dyn-1-3`,
          title: `${city} Golden Hour Overlook`,
          timeSlot: 'Golden Hour',
          duration: '1.5h',
          category: 'nature',
          description: `Watch the skyline and hills of ${city} glow warm gold as day drifts into evening.`,
          mascotTip: 'Bring a light layer for the sunset breeze.',
          recommendedBy: mascot,
          transitNote: 'Short uphill stroll or tram',
          sceneX: 80,
          sceneY: 46,
          neighborhood: 'Panorama Point',
        },
      ],
    },
  ];
  return padDays(firstDays, daysCount, city, mascot);
}

function guessCustomCityName(prompt: string): string {
  const inMatch = prompt.match(/(?:in|to|visit|explore|around)\s+([A-Z][a-zA-Z\s]{2,22}?)(?:\s+(?:for|with|and|on|this|next)|[,.!?]|$)/i);
  if (inMatch && inMatch[1]) {
    return inMatch[1]
      .trim()
      .split(/\s+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  }
  const cleaned = prompt
    .replace(/\b(\d+\s*days?|weekend|week|chill|foodie|adventure|scenic|trip|travel|ideas?|for|with|and|in|to)\b/gi, '')
    .trim();
  if (cleaned.length >= 2 && cleaned.length <= 26) {
    return cleaned
      .split(/\s+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  }
  return 'Kyoto';
}

export function createTripFromPreset(
  preset: DestinationPreset,
  mascotOverride?: MascotId,
  customPrompt?: string,
  daysOverride?: number,
): TripPlan {
  const daysCount = daysOverride ?? preset.defaultDays;
  const activeMascot = mascotOverride ?? preset.bestMascot;
  const days = padDays(preset.days, daysCount, preset.city, activeMascot);

  return {
    id: `trip-${preset.id}-${Date.now()}`,
    title: `Your ${preset.city} Adventure`,
    rawPrompt: customPrompt || preset.tagline,
    city: preset.city,
    country: preset.country,
    lat: preset.lat,
    lng: preset.lng,
    emoji: preset.emoji,
    daysCount,
    vibes: preset.vibes,
    activeMascot,
    heroImage: preset.heroImage,
    panoramaImage: preset.panoramaImage,
    topSpots: preset.topSpots,
    theme: preset.theme,
    packingTips: preset.packingTips,
    localPhrase: preset.localPhrase,
    days,
    createdAt: Date.now(),
  };
}

function buildCustomTopSpots(city: string, imageUrl: string, panoramaUrl: string): TopSpot[] {
  return [
    {
      id: `spot-${city}-1`,
      title: `${city} Vista`,
      subtitle: 'Breathtaking views',
      imageUrl,
      panoramaUrl,
      description: `Iconic skyline & sunlit panoramas across ${city}.`,
      locationBadge: `${city} Overlook`,
    },
    {
      id: `spot-${city}-2`,
      title: 'Old Quarter',
      subtitle: 'Historic streets',
      imageUrl,
      panoramaUrl,
      description: `Cobblestone lanes, artisan cafés & cultural landmarks.`,
      locationBadge: `Central ${city}`,
    },
    {
      id: `spot-${city}-3`,
      title: 'Night Lights',
      subtitle: 'Vibrant local life',
      imageUrl: panoramaUrl,
      panoramaUrl,
      description: `Evening markets, glowing avenues & regional street eats.`,
      locationBadge: `${city} After Dark`,
    },
  ];
}

export function buildTripFromRoughIdea(rawPrompt: string, selectedMascot?: MascotId): TripPlan {
  const prompt = rawPrompt.trim();
  const lower = prompt.toLowerCase();
  const daysCount = extractDaysCount(prompt, 3);
  const vibes = extractVibes(prompt);

  // 1. Check rich presets (also match Kyoto / Tokyo / Fuji -> Japan preset)
  const matchedPreset = DESTINATION_PRESETS.find(
    (p) =>
      lower.includes(p.city.toLowerCase()) ||
      lower.includes(p.country.toLowerCase()) ||
      lower.includes(p.id.toLowerCase()) ||
      (p.id === 'japan' && /(kyoto|tokyo|fuji|shibuya|osaka)/i.test(lower)),
  );

  if (matchedPreset) {
    const activeMascot = selectedMascot ?? pickBestMascot(vibes, matchedPreset.bestMascot);
    const plan = createTripFromPreset(matchedPreset, activeMascot, prompt, daysCount);
    plan.title = `Your ${matchedPreset.city} Adventure`;
    plan.vibes = vibes;
    return plan;
  }

  // 2. Check global city lookup
  const matchedWorld = WORLD_CITY_LOOKUP.find(
    (c) => lower.includes(c.city.toLowerCase()) || lower.includes(c.country.toLowerCase()),
  );

  const mascot = pickBestMascot(vibes, selectedMascot);

  if (matchedWorld) {
    const heroImage =
      matchedWorld.silhouette === 'neon'
        ? '/scenes/tokyo-360.jpg'
        : matchedWorld.silhouette === 'coastal'
          ? '/scenes/amalfi-hero.jpg'
          : matchedWorld.silhouette === 'europe'
            ? '/scenes/paris-hero.jpg'
            : matchedWorld.silhouette === 'temples'
              ? '/scenes/bali-hero.jpg'
              : '/scenes/world-horizon.jpg';

    return {
      id: `trip-${matchedWorld.city.toLowerCase()}-${Date.now()}`,
      title: `Your ${matchedWorld.city} Adventure`,
      rawPrompt: prompt,
      city: matchedWorld.city,
      country: matchedWorld.country,
      lat: matchedWorld.lat,
      lng: matchedWorld.lng,
      emoji: matchedWorld.emoji,
      daysCount,
      vibes,
      activeMascot: mascot,
      heroImage,
      panoramaImage: matchedWorld.silhouette === 'neon' ? '/scenes/tokyo-360.jpg' : heroImage,
      topSpots: buildCustomTopSpots(matchedWorld.city, heroImage, '/scenes/tokyo-360.jpg'),
      theme: matchedWorld.theme,
      packingTips: [
        'Comfortable walking shoes for neighborhood loops',
        'Portable charger for camera & transit maps',
        'Light outer layer for sunset breezes',
      ],
      localPhrase: { phrase: 'Hello & Thank you!', meaning: `Warm greetings in ${matchedWorld.city}` },
      days: buildDynamicCityDays(matchedWorld.city, daysCount, vibes, mascot),
      createdAt: Date.now(),
    };
  }

  // 3. Fallback custom destination anywhere
  const customCity = guessCustomCityName(prompt);
  const hash = customCity.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const lat = ((hash % 80) - 40);
  const lng = (((hash * 7) % 280) - 140);

  return {
    id: `trip-custom-${Date.now()}`,
    title: `Your ${customCity} Adventure`,
    rawPrompt: prompt,
    city: customCity,
    country: 'Dream Escape',
    lat,
    lng,
    emoji: '🧭',
    daysCount,
    vibes,
    activeMascot: mascot,
    heroImage: '/scenes/world-horizon.jpg',
    panoramaImage: '/scenes/tokyo-360.jpg',
    topSpots: buildCustomTopSpots(customCity, '/scenes/world-horizon.jpg', '/scenes/tokyo-360.jpg'),
    theme: {
      skyTop: '#23396B',
      skyBottom: '#FCE0B8',
      hillFar: '#7294C7',
      hillMid: '#3C598A',
      accent: '#4285F4',
      sunColor: '#FDE68A',
      silhouette: 'mountains',
    },
    packingTips: [
      'Comfy shoes for spontaneous side-street exploring',
      'Small daypack + refillable water bottle',
      'Camera or sketchbook for favorite corners',
    ],
    localPhrase: { phrase: 'Lead with curiosity!', meaning: `Ready to explore ${customCity}` },
    days: buildDynamicCityDays(customCity, daysCount, vibes, mascot),
    createdAt: Date.now(),
  };
}

export function swapStopWithMascot(stop: TravelStop, mascot: MascotId): TravelStop {
  if (stop.alternatives && stop.alternatives.length > 0) {
    const alt = stop.alternatives[0];
    const previousAsAlt: Omit<TravelStop, 'id' | 'alternatives'> = {
      title: stop.title,
      timeSlot: stop.timeSlot,
      duration: stop.duration,
      category: stop.category,
      description: stop.description,
      mascotTip: stop.mascotTip,
      recommendedBy: stop.recommendedBy,
      transitNote: stop.transitNote,
      sceneX: stop.sceneX,
      sceneY: stop.sceneY,
      neighborhood: stop.neighborhood,
    };
    return {
      ...alt,
      id: stop.id,
      recommendedBy: mascot,
      alternatives: [previousAsAlt],
    };
  }

  const mascotFlavor: Record<MascotId, { prefix: string; cat: TravelStop['category']; tip: string }> = {
    sparky: {
      prefix: 'Sunrise Icon Spot near',
      cat: 'landmark',
      tip: 'Sparky lit up this iconic viewpoint—shades on and camera ready!',
    },
    dino: {
      prefix: 'Secret Alley Detour near',
      cat: 'hidden-gem',
      tip: 'Chrome Dino found this quiet local shortcut away from the crowds!',
    },
    gopher: {
      prefix: 'Cozy Snack & Tea Stop by',
      cat: 'food',
      tip: 'Go Gopher smelled fresh pastries and warm broth right around the corner!',
    },
    pegman: {
      prefix: 'Golden Vista Spot above',
      cat: 'landmark',
      tip: 'Pegman dropped in for an unbeatable 180-degree postcard view!',
    },
    dash: {
      prefix: 'Breezy Sunset Stroll at',
      cat: 'nature',
      tip: 'Flutter Dash smoothed out the timing so you glide right into golden hour!',
    },
    bugdroid: {
      prefix: 'Smart Local Craft Stop at',
      cat: 'culture',
      tip: 'Bugdroid swapped in a relaxed indoor cultural gem with zero wait!',
    },
  };

  const flavor = mascotFlavor[mascot];
  const cleanPlace = stop.neighborhood || 'Town';
  return {
    ...stop,
    title: `${flavor.prefix} ${cleanPlace}`,
    category: flavor.cat,
    description: `A freshly remixed stop curated by ${MASCOTS[mascot].name}—lighter pace, local charm, and memorable views around ${cleanPlace}.`,
    mascotTip: flavor.tip,
    recommendedBy: mascot,
    sceneX: Math.min(88, Math.max(14, (stop.sceneX + 17) % 86)),
    sceneY: Math.min(72, Math.max(40, stop.sceneY - 4)),
    alternatives: [
      {
        title: stop.title,
        timeSlot: stop.timeSlot,
        duration: stop.duration,
        category: stop.category,
        description: stop.description,
        mascotTip: stop.mascotTip,
        recommendedBy: stop.recommendedBy,
        transitNote: stop.transitNote,
        sceneX: stop.sceneX,
        sceneY: stop.sceneY,
        neighborhood: stop.neighborhood,
      },
    ],
  };
}

export async function generateTripWithGemini(
  rawPrompt: string,
  apiKey: string,
  preferredMascot: MascotId,
): Promise<TripPlan> {
  const fallback = buildTripFromRoughIdea(rawPrompt, preferredMascot);

  const systemInstruction = `You are a playful visual travel planner guided by Google mascots (pegman, dino, dash, bugdroid, gopher).
Return ONLY valid JSON matching this structure:
{
  "city": "string",
  "country": "string",
  "lat": number,
  "lng": number,
  "emoji": "single emoji",
  "title": "short playful title",
  "daysCount": number (1-5),
  "packingTips": ["tip1", "tip2", "tip3"],
  "localPhrase": { "phrase": "string", "meaning": "string" },
  "days": [
    {
      "dayNumber": 1,
      "themeTitle": "string",
      "summary": "1 sentence",
      "stops": [
        {
          "title": "string",
          "timeSlot": "Morning" | "Afternoon" | "Golden Hour" | "Evening",
          "duration": "e.g. 1.5h",
          "category": "landmark" | "food" | "hidden-gem" | "nature" | "transit" | "culture",
          "description": "1-2 vivid sentences",
          "mascotTip": "1 playful insider tip",
          "recommendedBy": "pegman" | "dino" | "dash" | "bugdroid" | "gopher",
          "transitNote": "short hop note",
          "neighborhood": "string",
          "sceneX": number (15-85),
          "sceneY": number (42-70)
        }
      ]
    }
  ]
}`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: `${systemInstruction}\n\nTrip idea: "${rawPrompt}". Lead mascot: ${preferredMascot}.` }],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        },
      }),
    },
  );

  if (!response.ok) {
    throw new Error(`Gemini API returned ${response.status}`);
  }

  const data = await response.json();
  const text: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty AI response');

  const parsed = JSON.parse(text) as Partial<TripPlan>;
  if (!parsed.city || !Array.isArray(parsed.days) || parsed.days.length === 0) {
    throw new Error('Malformed AI itinerary');
  }

  const normalizedDays: TravelDay[] = parsed.days.map((d, dIdx) => ({
    dayNumber: d.dayNumber ?? dIdx + 1,
    themeTitle: d.themeTitle || `Day ${dIdx + 1} Adventure`,
    summary: d.summary || 'Explore at your own rhythm.',
    stops: (d.stops || []).map((s, sIdx) => ({
      id: `ai-${Date.now()}-${dIdx}-${sIdx}`,
      title: s.title || 'Scenic Stop',
      timeSlot: s.timeSlot || 'Morning',
      duration: s.duration || '1.5h',
      category: s.category || 'landmark',
      description: s.description || '',
      mascotTip: s.mascotTip || 'Take your time and look around!',
      recommendedBy: s.recommendedBy || preferredMascot,
      transitNote: s.transitNote || 'Easy stroll',
      neighborhood: s.neighborhood || parsed.city || 'Center',
      sceneX: typeof s.sceneX === 'number' ? Math.min(86, Math.max(14, s.sceneX)) : 20 + sIdx * 24,
      sceneY: typeof s.sceneY === 'number' ? Math.min(72, Math.max(42, s.sceneY)) : 55,
    })),
  }));

  return {
    ...fallback,
    city: parsed.city,
    country: parsed.country || fallback.country,
    lat: typeof parsed.lat === 'number' ? parsed.lat : fallback.lat,
    lng: typeof parsed.lng === 'number' ? parsed.lng : fallback.lng,
    emoji: parsed.emoji || fallback.emoji,
    title: parsed.title || `${normalizedDays.length} Days in ${parsed.city}`,
    daysCount: normalizedDays.length,
    packingTips: parsed.packingTips?.length ? parsed.packingTips : fallback.packingTips,
    localPhrase: parsed.localPhrase?.phrase ? parsed.localPhrase : fallback.localPhrase,
    days: normalizedDays,
    isAiGenerated: true,
  };
}

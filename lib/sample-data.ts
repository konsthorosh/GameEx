import type { ExchangeRequest, Game, UserGameCopy, UserProfile } from "@/types";

import { haversineKm } from "@/lib/utils";

/**
 * Placeholder data. Replace these arrays with API calls once the backend
 * exists — every page reads from here today.
 */

/** Catalogue titles. */
export const SAMPLE_GAMES: Game[] = [
  {
    id: "g-001",
    title: "The Witcher 3: Wild Hunt — Complete Edition",
    platform: "PlayStation 5",
    genre: "RPG",
    releaseYear: 2015,
    coverUrl:
      "https://placehold.co/300x400/indigo/white?text=The%20Witcher%203",
    description:
      "Both expansions included. The definitive version of the open-world witcher saga.",
    averageMarketPrice: 29.99,
  },
  {
    id: "g-002",
    title: "Forza Horizon 5",
    platform: "Xbox Series X|S",
    genre: "Racing",
    releaseYear: 2021,
    coverUrl:
      "https://placehold.co/300x400/indigo/white?text=Forza%20Horizon%205",
    description: "Open-world racing across a stylised Mexico.",
    averageMarketPrice: 39.99,
  },
  {
    id: "g-003",
    title: "The Legend of Zelda: Tears of the Kingdom",
    platform: "Nintendo Switch",
    genre: "Adventure",
    releaseYear: 2023,
    coverUrl: "https://placehold.co/300x400/indigo/white?text=Zelda%20TOTK",
    description: "Sequel to Breath of the Wild, with vertical exploration.",
    averageMarketPrice: 54.99,
  },
  {
    id: "g-004",
    title: "Elden Ring",
    platform: "PlayStation 4",
    genre: "Action",
    releaseYear: 2022,
    coverUrl: "https://placehold.co/300x400/indigo/white?text=Elden%20Ring",
    description: "FromSoftware's open-world action RPG.",
    averageMarketPrice: 34.99,
  },
  {
    id: "g-005",
    title: "EA Sports FC 24",
    platform: "PlayStation 5",
    genre: "Sports",
    releaseYear: 2023,
    coverUrl: "https://placehold.co/300x400/indigo/white?text=EA%20FC%2024",
    description: "The latest season of the world's game, with HyperMotion V.",
    averageMarketPrice: 49.99,
  },
  {
    id: "g-006",
    title: "God of War Ragnarök",
    platform: "PlayStation 5",
    genre: "Action",
    releaseYear: 2022,
    coverUrl: "https://placehold.co/300x400/indigo/white?text=God%20of%20War",
    description: "Kratos and Atreus face the end of the Norse saga.",
    averageMarketPrice: 44.99,
  },
  {
    id: "g-007",
    title: "Marvel's Spider-Man 2",
    platform: "PlayStation 5",
    genre: "Action",
    releaseYear: 2023,
    coverUrl: "https://placehold.co/300x400/indigo/white?text=Spider-Man%202",
    description: "Two Spider-Men, one symbiote threat across New York.",
    averageMarketPrice: 49.99,
  },
  {
    id: "g-008",
    title: "Halo Infinite",
    platform: "Xbox Series X|S",
    genre: "Shooter",
    releaseYear: 2021,
    coverUrl: "https://placehold.co/300x400/indigo/white?text=Halo%20Infinite",
    description:
      "Master Chief returns to Zeta Halo in the biggest campaign yet.",
    averageMarketPrice: 29.99,
  },
  {
    id: "g-009",
    title: "Super Mario Bros. Wonder",
    platform: "Nintendo Switch",
    genre: "Platformer",
    releaseYear: 2023,
    coverUrl: "https://placehold.co/300x400/indigo/white?text=Mario%20Wonder",
    description: "Side-scrolling Mario with reality-bending Wonder Flowers.",
    averageMarketPrice: 44.99,
  },
  {
    id: "g-010",
    title: "Gran Turismo 7",
    platform: "PlayStation 5",
    genre: "Racing",
    releaseYear: 2022,
    coverUrl:
      "https://placehold.co/300x400/indigo/white?text=Gran%20Turismo%207",
    description: "The return of the classic simulation racing series.",
    averageMarketPrice: 39.99,
  },
  {
    id: "g-011",
    title: "Red Dead Redemption 2",
    platform: "Xbox One",
    genre: "Action",
    releaseYear: 2018,
    coverUrl: "https://placehold.co/300x400/indigo/white?text=Red%20Dead%202",
    description: "Arthur Morgan and the Van der Linde gang in the dying West.",
    averageMarketPrice: 24.99,
  },
  {
    id: "g-012",
    title: "FIFA 23",
    platform: "PlayStation 4",
    genre: "Sports",
    releaseYear: 2022,
    coverUrl: "https://placehold.co/300x400/indigo/white?text=FIFA%2023",
    description: "The last FIFA-branded football title, with World Cup modes.",
    averageMarketPrice: 19.99,
  },
  {
    id: "g-013",
    title: "Baldur's Gate 3",
    platform: "PlayStation 5",
    genre: "RPG",
    releaseYear: 2023,
    coverUrl:
      "https://placehold.co/300x400/indigo/white?text=Baldurs%20Gate%203",
    description: "A sprawling D&D RPG built on choice and dice.",
    averageMarketPrice: 44.99,
  },
  {
    id: "g-014",
    title: "Mario Kart 8 Deluxe",
    platform: "Nintendo Switch",
    genre: "Racing",
    releaseYear: 2017,
    coverUrl: "https://placehold.co/300x400/indigo/white?text=Mario%20Kart%208",
    description: "The definitive kart racer, with every track unlocked.",
    averageMarketPrice: 44.99,
  },
  {
    id: "g-015",
    title: "Starfield",
    platform: "Xbox Series X|S",
    genre: "RPG",
    releaseYear: 2023,
    coverUrl: "https://placehold.co/300x400/indigo/white?text=Starfield",
    description: "Bethesda's first new universe in 25 years, among the stars.",
    averageMarketPrice: 49.99,
  },
];

/** Member profiles. `isPublicLocation` drives whether the map may show them. */
export const SAMPLE_PROFILES: UserProfile[] = [
  {
    id: "p-001",
    userId: "u-001",
    displayName: "Anna K.",
    bio: "RPG collector, always happy to meet in the city centre.",
    city: "Berlin",
    address: "Alexanderplatz 1, 10178 Berlin",
    latitude: 52.5219,
    longitude: 13.4132,
    contactPhone: "+49 30 000 0001",
    isPublicLocation: true,
  },
  {
    id: "p-002",
    userId: "u-002",
    displayName: "Maxim V.",
    bio: "Racing and driving games. Potsdamer Platz area.",
    city: "Berlin",
    address: "Potsdamer Platz 5, 10785 Berlin",
    latitude: 52.5074,
    longitude: 13.3904,
    isPublicLocation: true,
  },
  {
    id: "p-003",
    userId: "u-003",
    displayName: "Sofia L.",
    bio: "Nintendo fan. Location kept private.",
    city: "Potsdam",
    latitude: 52.3906,
    longitude: 13.0645,
    isPublicLocation: false,
  },
  {
    id: "p-004",
    userId: "u-004",
    displayName: "Daniel R.",
    bio: "Souls games and anything FromSoftware.",
    city: "Berlin",
    address: "Schönhauser Allee 42, 10435 Berlin",
    latitude: 52.53,
    longitude: 13.38,
    isPublicLocation: true,
  },
];

/** Physical copies members are offering. */
export const SAMPLE_COPIES: UserGameCopy[] = [
  {
    id: "c-001",
    userId: "u-001",
    gameId: "g-001",
    condition: "good",
    hasBox: true,
    hasManual: true,
    purchasePrice: 24.99,
    askingPrice: 22,
    suggestedPrice: 25,
    status: "available",
    notes: "Complete edition with both expansions. Disc in excellent shape.",
    isLocationPublic: true,
    photos: [],
    listedAt: "2026-11-10T09:00:00Z",
    viewCount: 12,
  },
  {
    id: "c-002",
    userId: "u-002",
    gameId: "g-002",
    condition: "like_new",
    hasBox: true,
    hasManual: false,
    purchasePrice: 39.99,
    askingPrice: 30,
    suggestedPrice: 32,
    status: "available",
    notes: "Played twice, no scratches. Open to swaps for racing titles.",
    isLocationPublic: true,
    photos: [],
    listedAt: "2026-11-12T14:30:00Z",
    viewCount: 7,
  },
  {
    id: "c-003",
    userId: "u-003",
    gameId: "g-003",
    condition: "new",
    hasBox: true,
    hasManual: true,
    purchasePrice: 59.99,
    askingPrice: 55,
    suggestedPrice: 55,
    status: "reserved",
    notes: "Sealed copy, duplicate gift. Looking for any Zelda or Mario title.",
    isLocationPublic: false,
    photos: [],
    listedAt: "2026-11-08T18:15:00Z",
    viewCount: 21,
  },
  {
    id: "c-004",
    userId: "u-004",
    gameId: "g-004",
    condition: "fair",
    hasBox: false,
    hasManual: false,
    purchasePrice: 19.99,
    askingPrice: 15,
    suggestedPrice: 18,
    status: "available",
    notes: "Original case, manual missing. Game itself runs perfectly.",
    isLocationPublic: true,
    photos: [],
    listedAt: "2026-11-14T08:45:00Z",
    viewCount: 3,
  },
];

/** Swap proposals between members. */
export const SAMPLE_EXCHANGE_REQUESTS: ExchangeRequest[] = [
  {
    id: "er-001",
    requesterId: "u-002",
    ownerCopyId: "c-001",
    offeredCopyId: "c-002",
    additionalPayment: 5,
    status: "pending",
    message: "I can cover the price difference in cash.",
    meetAddress: "Alexanderplatz, Berlin",
    meetDate: "2026-11-20T18:00:00Z",
    createdAt: "2026-11-15T10:00:00Z",
    updatedAt: "2026-11-15T10:00:00Z",
  },
  {
    id: "er-002",
    requesterId: "u-004",
    ownerCopyId: "c-003",
    offeredCopyId: "c-004",
    status: "accepted",
    message: "Happy to swap at the weekend.",
    meetAddress: "Potsdam Hauptbahnhof",
    meetDate: "2026-11-22T12:00:00Z",
    createdAt: "2026-11-13T12:00:00Z",
    updatedAt: "2026-11-14T09:20:00Z",
  },
  {
    id: "er-003",
    requesterId: "u-001",
    ownerCopyId: "c-004",
    offeredCopyId: "c-001",
    status: "completed",
    createdAt: "2026-10-30T11:00:00Z",
    updatedAt: "2026-11-02T16:00:00Z",
  },
];

/** A copy joined with its catalogue title and owner profile. */
export interface Listing {
  copy: UserGameCopy;
  game: Game;
  owner: UserProfile | undefined;
}

function findGame(gameId: string): Game {
  const game = SAMPLE_GAMES.find((item) => item.id === gameId);

  if (!game) {
    throw new Error(`Unknown gameId: ${gameId}`);
  }

  return game;
}

/** Every copy, joined with its game and owner. What the catalogue renders. */
export const SAMPLE_LISTINGS: Listing[] = SAMPLE_COPIES.map((copy) => ({
  copy,
  game: findGame(copy.gameId),
  owner: SAMPLE_PROFILES.find((profile) => profile.userId === copy.userId),
}));

/** All copies of one catalogue title. */
export function copiesForGame(gameId: string): UserGameCopy[] {
  return SAMPLE_COPIES.filter((copy) => copy.gameId === gameId);
}

/** Distance from a reference point to a listing's owner, if they share one. */
export function listingDistanceKm(
  listing: Listing,
  reference: { latitude: number; longitude: number },
): number | undefined {
  const { owner } = listing;

  if (
    !owner?.isPublicLocation ||
    owner.latitude === undefined ||
    owner.longitude === undefined
  ) {
    return undefined;
  }

  return haversineKm(
    reference.latitude,
    reference.longitude,
    owner.latitude,
    owner.longitude,
  );
}

/** Centroid of every profile that has chosen to share its location. */
export function publicLocationCentroid(): {
  latitude: number;
  longitude: number;
} {
  const publicProfiles = SAMPLE_PROFILES.filter(
    (profile) =>
      profile.isPublicLocation &&
      profile.latitude !== undefined &&
      profile.longitude !== undefined,
  );

  if (publicProfiles.length === 0) {
    return { latitude: 52.5219, longitude: 13.4132 };
  }

  return {
    latitude:
      publicProfiles.reduce(
        (sum, profile) => sum + (profile.latitude ?? 0),
        0,
      ) / publicProfiles.length,
    longitude:
      publicProfiles.reduce(
        (sum, profile) => sum + (profile.longitude ?? 0),
        0,
      ) / publicProfiles.length,
  };
}

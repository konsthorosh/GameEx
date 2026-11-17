export type Platform =
  | "PlayStation 5"
  | "PlayStation 4"
  | "Xbox Series X|S"
  | "Xbox One"
  | "Nintendo Switch"
  | "PC";

export type GameCondition = "new" | "like_new" | "good" | "fair";

export type ListingStatus = "available" | "reserved" | "exchanged";

export type ExchangeRequestStatus =
  | "pending"
  | "accepted"
  | "rejected"
  | "completed"
  | "cancelled";

export interface User {
  id: string;
  username: string;
  email: string;
  reputation: number;
  createdAt: string;
}

/**
 * A catalogue title: the abstract game, independent of who owns a copy.
 */
export interface Game {
  id: string;
  title: string;
  platform: Platform;
  genre: string;
  releaseYear?: number;
  coverUrl?: string;
  description?: string;
  averageMarketPrice?: number;
}

/**
 * A physical copy owned by a member. This is the unit that gets exchanged.
 */
export interface UserGameCopy {
  id: string;
  userId: string;
  gameId: string;
  condition: GameCondition;
  hasBox: boolean;
  hasManual: boolean;
  purchasePrice?: number;
  askingPrice?: number;
  suggestedPrice?: number;
  status: ListingStatus;
  notes?: string;
  /** Whether the owner allows this copy's location to appear on the map. */
  isLocationPublic: boolean;
  photos: string[];
  listedAt: string;
  viewCount: number;
}

/**
 * Member profile, including an optional, privacy-controlled location.
 */
export interface UserProfile {
  id: string;
  userId: string;
  displayName: string;
  bio?: string;
  city?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  contactPhone?: string;
  isPublicLocation: boolean;
}

/**
 * A swap proposal: the requester offers `offeredCopyId` (plus optional cash)
 * for the owner's `ownerCopyId`.
 */
export interface ExchangeRequest {
  id: string;
  requesterId: string;
  ownerCopyId: string;
  offeredCopyId: string;
  additionalPayment?: number;
  status: ExchangeRequestStatus;
  message?: string;
  meetAddress?: string;
  meetDate?: string;
  createdAt: string;
  updatedAt: string;
}

import type {
  ExchangeRequestStatus,
  GameCondition,
  ListingStatus,
  Platform,
} from "@/types";

export const PLATFORMS: Platform[] = [
  "PlayStation 5",
  "PlayStation 4",
  "Xbox Series X|S",
  "Xbox One",
  "Nintendo Switch",
  "PC",
];

export const CONDITIONS: GameCondition[] = [
  "new",
  "like_new",
  "good",
  "fair",
  "poor",
];

/** Search radii offered on the map page, in kilometres. */
export const MAP_RADII_KM = [5, 10, 25, 50] as const;

/** Human-readable label for a game condition. */
export function conditionLabel(condition: GameCondition): string {
  return condition
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

/** Human-readable label for a console platform. */
export function platformLabel(platform: Platform): string {
  return platform;
}

/** Badge colour that matches how worn a copy is. */
export function conditionVariant(
  condition: GameCondition,
): "success" | "neutral" | "warning" {
  switch (condition) {
    case "new":
    case "like_new":
      return "success";
    case "good":
      return "neutral";
    case "fair":
    case "poor":
      return "warning";
  }
}

/** Badge colour for a copy's listing status. */
export function listingStatusVariant(
  status: ListingStatus,
): "success" | "neutral" | "warning" {
  switch (status) {
    case "available":
      return "success";
    case "reserved":
      return "warning";
    case "exchanged":
      return "neutral";
  }
}

/** Badge colour for an exchange request's lifecycle status. */
export function requestStatusVariant(
  status: ExchangeRequestStatus,
): "success" | "neutral" | "warning" {
  switch (status) {
    case "accepted":
    case "completed":
      return "success";
    case "pending":
      return "warning";
    case "rejected":
    case "cancelled":
      return "neutral";
  }
}

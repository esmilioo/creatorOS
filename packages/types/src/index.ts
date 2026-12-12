
export type SocialPlatform =
  | "instagram"
  | "tiktok"
  | "youtube";

export type ContentStatus =
  | "idea"
  | "draft"
  | "scheduled"
  | "published";

export interface CreatorProfile {
  id: string;
  displayName: string;
  username: string;
  bio: string;
  avatarUrl?: string;
}

export interface ContentItem {
  id: string;
  title: string;
  description: string;
  status: ContentStatus;
  platforms: SocialPlatform[];
  scheduledAt?: string;
  createdAt: string;
}

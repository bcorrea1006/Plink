// TODO: Consider adding userId and pianoId fields to match db schema?

export type Review = {
  id: string;
  pianoID: string;
  userID: string;
  username: string;
  profilePicture: string | null;
  rating: number;
  tuning: number;
  access: 'public'| 'private' | 'restricted';
  notes: string;
  images?: string[];
  // number if DB expects Epoch Milliseconds
  // string if it expects ISO-8601 strings
  // (most likely ISO6801 bc human readable)
  createdAt: number | string;
}
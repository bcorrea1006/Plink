// TODO: Consider adding userId and pianoId fields to match db schema?

export type Review = {
  id: string;
  pianoID: string;
  userID: string;
  rating: number;
  tuning: number;
  access: 'public'| 'private' | 'restricted';
  notes: string;
  // number if DB expects Epoch Milliseconds
  // string if it expects ISO-8601 strings
  // (most likely ISO6801 bc human readable)
  images?: string[];
  createdAt: number | string;
}
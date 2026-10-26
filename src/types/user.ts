export type User = {
  id: string;
  email: string;
  username: string;
  // number if DB expects Epoch Milliseconds
  // string if it expects ISO-8601 strings
  // (most likley ISO6801 bc human readable)
  createdAt: number | string;
  profilePicture: string;
}
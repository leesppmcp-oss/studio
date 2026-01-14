export type Outfit = {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  items: string[];
};

export type UserProfile = {
  name: string;
  location: string;
  stylePreferences: string;
};

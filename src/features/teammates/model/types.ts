export interface TeammatePost {
  id: number;
  username: string;
  initial: string;
  avatarBg: string;
  status: string;
  game: string;
  gameImage?: string;
  rank: string;
  bio: string;
  tags: string[];
}

export interface OnlineFriend {
  id: number;
  username: string;
  initial: string;
  avatarBg: string;
  activity: string;
}

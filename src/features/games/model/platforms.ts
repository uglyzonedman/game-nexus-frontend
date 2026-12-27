const PLATFORM_SHORT_NAMES: Record<string, string> = {
  'PC (Microsoft Windows)': 'PC',
  'PlayStation 5': 'PS5',
  'PlayStation 4': 'PS4',
  'Xbox Series X|S': 'Xbox Series',
  'Nintendo Switch': 'Switch',
};

export const formatPlatformName = (name: string): string => {
  return PLATFORM_SHORT_NAMES[name] ?? name;
};

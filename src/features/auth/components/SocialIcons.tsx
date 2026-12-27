export const SteamIcon = ({ className }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="15.5" cy="8.5" r="3" />
      <circle cx="6.5" cy="17.5" r="2.25" />
      <path d="M13 10.5 8 15.5" />
    </svg>
  );
};

export const DiscordIcon = ({ className }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8.5 7.2A14 14 0 0 1 12 6.5a14 14 0 0 1 3.5.7l1.2 1.8c1 2.2 1.3 4.8.8 7.5a10 10 0 0 1-3.3 1.4l-.8-1.4a8 8 0 0 1-2.8 0l-.8 1.4a10 10 0 0 1-3.3-1.4c-.5-2.7-.2-5.3.8-7.5l1.2-1.8Z" />
      <circle cx="9.75" cy="12.5" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="14.25" cy="12.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
};

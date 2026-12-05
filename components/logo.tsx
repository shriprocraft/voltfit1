export function Logo() {
  return (
    <a href="#home" className="flex min-h-11 items-center gap-2.5" aria-label="VOLT FIT home">
      <svg viewBox="0 0 40 40" className="size-9" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#D6321E" />
        <path d="M5 15h3v10H5zM9 12h4v16H9zM27 12h4v16h-4zM32 15h3v10h-3zM23 7 14 22h5l-2 11 9-15h-5z" fill="#fff" />
      </svg>
      <span className="display whitespace-nowrap text-lg min-[360px]:text-xl">
        VOLT <span className="text-accent">FIT</span>
      </span>
    </a>
  );
}

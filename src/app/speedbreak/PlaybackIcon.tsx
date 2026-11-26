export default function PlaybackIcon({ playing }: { playing: boolean }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      {playing ? <path d="M6 4h4v16H6zm8 0h4v16h-4z" /> : <path d="m7 3 14 9-14 9z" />}
    </svg>
  );
}

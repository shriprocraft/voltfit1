export default function Loading() {
  return (
    <div className="grid min-h-screen place-items-center" role="status" aria-label="Loading">
      <div className="size-10 animate-spin rounded-full border-2 border-line border-t-accent" />
    </div>
  );
}

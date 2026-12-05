import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-content-center justify-items-center gap-6 px-6 text-center">
      <h1 className="display h2">Page not found</h1>
      <p className="text-muted">That address doesn’t exist on this site.</p>
      <Button asChild><Link href="/">Back to home</Link></Button>
    </main>
  );
}

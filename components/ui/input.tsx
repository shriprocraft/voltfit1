import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn("h-14 w-full min-w-0 rounded-sm border px-4 text-base", className)} {...props} />;
}

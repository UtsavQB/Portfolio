import { Loader2 } from "lucide-react";

export function Loader() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-white dark:bg-zinc-950">
      <Loader2 className="h-10 w-10 animate-spin text-zinc-900 dark:text-zinc-50" />
    </div>
  );
}

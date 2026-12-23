import { GeetdleApp } from "@/components/games/geetdle/geetdle-app";

// The board's HTML contains today's puzzle number. Statically prerendered, it
// would keep the last deploy's number and mismatch on hydration every day after.
export const dynamic = "force-dynamic";

export default function GeetdlePage() {
  return <GeetdleApp />;
}

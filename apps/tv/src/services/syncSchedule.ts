import { SYNC_SLOT_MS } from "../config/appConfig";

const MAX_JITTER_MS = 15 * 1000;

/**
 * Runs `task` at fixed wall-clock slots (e.g. :00, :15, :30, :45) plus a small random jitter.
 *
 * Every TV syncs in the same short window, so the database (Neon free plan) can scale to zero
 * between slots instead of being woken up every few seconds by each TV at a different moment.
 */
export function scheduleOnClockSlots(task: () => void | Promise<void>, slotMs = SYNC_SLOT_MS) {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let stopped = false;

  const scheduleNext = () => {
    if (stopped) return;
    const now = Date.now();
    const nextSlot = Math.floor(now / slotMs) * slotMs + slotMs;
    const delay = nextSlot - now + Math.floor(Math.random() * MAX_JITTER_MS);
    timer = setTimeout(async () => {
      try {
        await task();
      } catch {
        // Each sync step handles its own errors; never let one break the schedule.
      }
      scheduleNext();
    }, delay);
  };

  scheduleNext();

  return () => {
    stopped = true;
    if (timer) clearTimeout(timer);
  };
}

import { sendScreenEvent } from "./apiClient";
import type { DeviceSession, ScreenEventInput } from "../types/signage";

const MAX_QUEUED_EVENTS = 50;
let queued: ScreenEventInput[] = [];

/** Sends an event right away (rare events: updates, remote commands). */
export function reportScreenEvent(session: DeviceSession, input: ScreenEventInput) {
  return sendScreenEvent(session.screenId, session.deviceKey, input).catch(() => undefined);
}

/**
 * Keeps a frequent event (playback errors, sync failures) until the next sync slot,
 * so a broken media file doesn't wake the database on every playlist loop.
 * Repeats of the same type/media/message are collapsed.
 */
export function queueScreenEvent(input: ScreenEventInput) {
  const duplicate = queued.some(
    (event) => event.type === input.type && event.mediaId === input.mediaId && event.message === input.message
  );
  if (duplicate) return;
  queued.push(input);
  if (queued.length > MAX_QUEUED_EVENTS) {
    queued = queued.slice(-MAX_QUEUED_EVENTS);
  }
}

export async function flushScreenEvents(session: DeviceSession) {
  const pending = queued;
  queued = [];
  for (const event of pending) {
    await reportScreenEvent(session, event);
  }
}

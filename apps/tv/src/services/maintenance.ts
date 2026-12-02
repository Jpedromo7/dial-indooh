import * as FileSystem from "expo-file-system/legacy";
import * as Updates from "expo-updates";
import { getZonedNow } from "@dialindooh/shared";
import type { DeviceSession } from "../types/signage";

const PAUSE_FILE = `${FileSystem.documentDirectory ?? ""}watchdog_pause_until`;
const APP_STARTED_AT = Date.now();

/** Pausa o vigia nativo (que reabre o app) para permitir mexer nas configurações da TV. */
export async function pauseWatchdog(minutes: number) {
  await FileSystem.writeAsStringAsync(PAUSE_FILE, String(Date.now() + minutes * 60 * 1000)).catch(() => undefined);
}

export async function resumeWatchdog() {
  await FileSystem.deleteAsync(PAUSE_FILE, { idempotent: true }).catch(() => undefined);
}

const CRASH_FILE = `${FileSystem.documentDirectory ?? ""}last_crash.txt`;

/**
 * O CrashGuard nativo grava o erro fatal em "last_crash.txt" antes de reabrir o app.
 * Na abertura seguinte, envia ao painel (Eventos da tela) e apaga o arquivo.
 */
export async function reportPreviousCrash(session: DeviceSession) {
  const content = await FileSystem.readAsStringAsync(CRASH_FILE).catch(() => null);
  if (!content) return;
  await FileSystem.deleteAsync(CRASH_FILE, { idempotent: true }).catch(() => undefined);

  const [crashedAtMs, thread, ...traceLines] = content.split("\n");
  const trace = traceLines.join("\n").trim();
  const crashedAt = Number(crashedAtMs);
  const summary = (traceLines[0] ?? "erro desconhecido").trim().slice(0, 380);
  const { reportScreenEvent } = await import("./screenEvents");
  await reportScreenEvent(session, {
    level: "error",
    type: "app_crashed",
    message: `O app travou e foi reaberto automaticamente. ${summary}`.slice(0, 500),
    metadata: {
      crashedAt: Number.isFinite(crashedAt) ? new Date(crashedAt).toISOString() : null,
      thread: thread ?? null,
      trace
    }
  });
}

/**
 * Reinício diário entre 04:00 e 04:10 (fuso do terminal): libera memória das TV boxes
 * e aplica atualizações remotas do app: APK novo publicado no painel ou, se não houver, Expo Updates.
 */
export async function maybeDailyRestart(timezone: string, session: DeviceSession) {
  const now = getZonedNow(timezone);
  const inWindow = now.minutes >= 4 * 60 && now.minutes < 4 * 60 + 10;
  const runningLongEnough = Date.now() - APP_STARTED_AT > 60 * 60 * 1000;

  if (!inWindow || !runningLongEnough) {
    return;
  }

  // Import tardio: evita ciclo maintenance <-> appUpdater.
  const { hasPendingAppUpdate, installAppUpdate } = await import("./appUpdater");
  if (await hasPendingAppUpdate()) {
    const result = await installAppUpdate(session).catch(() => null);
    // Instalando: o Android reabre o app atualizado. Não recarrega por cima.
    if (result === "installing") return;
  }

  try {
    const update = await Updates.checkForUpdateAsync();
    if (update.isAvailable) {
      await Updates.fetchUpdateAsync();
    }
  } catch {
    // Sem internet ou em modo de desenvolvimento: só reinicia.
  }

  await Updates.reloadAsync().catch(() => undefined);
}

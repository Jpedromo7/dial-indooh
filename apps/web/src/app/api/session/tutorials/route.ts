import { z } from "zod";
import { prisma } from "@/server/db";
import { requireUser } from "@/server/auth";
import { apiRoute, readJson } from "@/server/http";

export const runtime = "nodejs";

/**
 * Tutoriais de primeira visita já vistos pelo usuário (vale em qualquer aparelho).
 * Guardado na tabela genérica ExternalCache (chave `tutorials:<userId>`) para não exigir mudança de schema.
 */
const cacheKey = (userId: string) => `tutorials:${userId}`;
const tutorialId = z.string().trim().min(1).max(60).regex(/^[a-z0-9-]+$/);
const markSchema = z.object({ id: tutorialId });

async function readSeen(userId: string): Promise<string[]> {
  const row = await prisma.externalCache.findUnique({ where: { key: cacheKey(userId) } });
  const seen = (row?.data as { seen?: unknown } | null)?.seen;
  return Array.isArray(seen) ? seen.filter((item): item is string => typeof item === "string") : [];
}

export const GET = apiRoute(async (request) => {
  const context = await requireUser(request);
  return { seen: await readSeen(context.user.id) };
});

export const POST = apiRoute(async (request) => {
  const context = await requireUser(request);
  const { id } = await readJson(request, markSchema);
  const current = await readSeen(context.user.id);

  if (current.includes(id)) {
    return { seen: current };
  }

  const seen = [...current, id].slice(-100);
  await prisma.externalCache.upsert({
    where: { key: cacheKey(context.user.id) },
    create: { key: cacheKey(context.user.id), data: { seen } },
    update: { data: { seen }, fetchedAt: new Date() }
  });
  return { seen };
});

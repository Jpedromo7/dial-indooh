"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { useSession } from "@/components/layout/session-context";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/lib/api-client";
import { getTourForPath, type Tour, type TourContext, type TourStep } from "./tours";

/* ------------------------------------------------------------------ */
/* Tutoriais já vistos: servidor (vale em qualquer aparelho) + cópia local */
/* ------------------------------------------------------------------ */

let seenCache: { userId: string; seen: Set<string> } | null = null;
let seenRequest: { userId: string; promise: Promise<Set<string> | null> } | null = null;

const localKey = (userId: string) => `dplayer:tutorials:${userId}`;

function readLocal(userId: string): string[] {
  try {
    const value = JSON.parse(window.localStorage.getItem(localKey(userId)) ?? "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function writeLocal(userId: string, seen: Set<string>) {
  try {
    window.localStorage.setItem(localKey(userId), JSON.stringify([...seen]));
  } catch {
    // Sem localStorage (modo privado etc.): o servidor continua valendo.
  }
}

/** Retorna null quando o servidor não respondeu e não há registro local (aí não abrimos sozinhos). */
function loadSeen(userId: string): Promise<Set<string> | null> {
  if (seenCache?.userId === userId) return Promise.resolve(seenCache.seen);
  if (seenRequest?.userId === userId) return seenRequest.promise;

  const promise = apiClient
    .getSeenTutorials()
    .then(({ seen }) => {
      const merged = new Set([...seen, ...readLocal(userId)]);
      seenCache = { userId, seen: merged };
      writeLocal(userId, merged);
      return merged;
    })
    .catch(() => {
      const local = readLocal(userId);
      return local.length ? new Set(local) : null;
    })
    .finally(() => {
      seenRequest = null;
    });

  seenRequest = { userId, promise };
  return promise;
}

function markSeen(userId: string, id: string) {
  const seen = seenCache?.userId === userId ? seenCache.seen : new Set(readLocal(userId));
  seen.add(id);
  seenCache = { userId, seen };
  writeLocal(userId, seen);
  void apiClient.markTutorialSeen(id).catch(() => undefined);
}

/* ------------------------------------------------------------------ */
/* Helpers de DOM                                                      */
/* ------------------------------------------------------------------ */

function findTarget(target: TourStep["target"]): HTMLElement | null {
  if (!target) return null;
  const names = Array.isArray(target) ? target : [target];

  for (const name of names) {
    for (const element of document.querySelectorAll<HTMLElement>(`[data-tour="${name}"]`)) {
      const rect = element.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) return element;
    }
  }

  return null;
}

/** Espera a página terminar de carregar (sem esqueletos de carregamento), com limite de tempo. */
function waitForPage(signal: { cancelled: boolean }): Promise<void> {
  const started = Date.now();

  return new Promise((resolve) => {
    const check = () => {
      if (signal.cancelled) return;
      const elapsed = Date.now() - started;
      const loading = document.querySelector("[data-loading-skeleton]");

      if ((elapsed > 700 && !loading) || elapsed > 8000) {
        // Um respiro extra para a página desenhar o conteúdo que acabou de chegar.
        window.setTimeout(resolve, 250);
        return;
      }

      window.setTimeout(check, 200);
    };
    check();
  });
}

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

const PAD = 6;

/* ------------------------------------------------------------------ */
/* Componente                                                          */
/* ------------------------------------------------------------------ */

/**
 * Tutorial guiado da página atual. Abre sozinho na primeira visita (por usuário) e
 * pode ser reaberto pelo botão de ajuda do cabeçalho.
 */
export function usePageTutorial({ title, description }: { title: string; description?: string }) {
  const pathname = usePathname();
  const { session } = useSession();
  const tour = getTourForPath(pathname);
  const userId = session?.user.id ?? null;
  const [run, setRun] = useState<{ tour: Tour; key: number } | null>(null);

  const context: TourContext = { title, description, isAdmin: Boolean(session?.isAdmin) };
  const contextRef = useRef(context);
  contextRef.current = context;

  // Primeira visita: abre sozinho quando a página terminar de carregar.
  useEffect(() => {
    if (!tour || !userId) return;
    const signal = { cancelled: false };

    void loadSeen(userId).then(async (seen) => {
      if (signal.cancelled || !seen || seen.has(tour.id)) return;
      await waitForPage(signal);
      if (!signal.cancelled) setRun({ tour, key: Date.now() });
    });

    return () => {
      signal.cancelled = true;
    };
  }, [tour, userId]);

  const start = useCallback(() => {
    if (tour) setRun({ tour, key: Date.now() });
  }, [tour]);

  const finish = useCallback(() => {
    if (run && userId) markSeen(userId, run.tour.id);
    setRun(null);
  }, [run, userId]);

  const element = run ? <TourOverlay context={contextRef.current} key={run.key} onClose={finish} tour={run.tour} /> : null;

  return { available: Boolean(tour), start, element };
}

function TourOverlay({ tour, context, onClose }: { tour: Tour; context: TourContext; onClose: () => void }) {
  // Passos que fazem sentido agora: sem alvo (centro) ou com alvo visível na tela.
  const [steps] = useState(() =>
    tour.steps.filter((step) => (!step.adminOnly || context.isAdmin) && (!step.target || findTarget(step.target)))
  );
  const [index, setIndex] = useState(0);
  const [rect, setRect] = useState<Rect | null>(null);
  const [cardSize, setCardSize] = useState({ width: 380, height: 260 });
  const [viewport, setViewport] = useState({ width: 1024, height: 768 });
  const cardRef = useRef<HTMLDivElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const step = steps[index];
  const isLast = index === steps.length - 1;

  // Rola até o elemento do passo e acompanha a posição dele (rolagem, redimensionamento).
  useEffect(() => {
    if (!step) return;
    const element = findTarget(step.target);

    if (element) {
      const large = element.getBoundingClientRect().height > window.innerHeight * 0.55;
      element.scrollIntoView({ block: large ? "start" : "center", inline: "nearest", behavior: "smooth" });
    }

    let frame = 0;
    const update = () => {
      const current = element && element.isConnected ? element : findTarget(step.target);
      if (current) {
        const box = current.getBoundingClientRect();
        setRect((previous) =>
          previous && previous.top === box.top && previous.left === box.left && previous.width === box.width && previous.height === box.height
            ? previous
            : { top: box.top, left: box.left, width: box.width, height: box.height }
        );
      } else {
        setRect(null);
      }
      setViewport((previous) =>
        previous.width === window.innerWidth && previous.height === window.innerHeight ? previous : { width: window.innerWidth, height: window.innerHeight }
      );
      frame = window.requestAnimationFrame(update);
    };
    update();

    return () => window.cancelAnimationFrame(frame);
  }, [step]);

  useLayoutEffect(() => {
    if (!cardRef.current) return;
    const box = cardRef.current.getBoundingClientRect();
    setCardSize((previous) => (previous.width === box.width && previous.height === box.height ? previous : { width: box.width, height: box.height }));
  });

  useEffect(() => {
    nextRef.current?.focus({ preventScroll: true });
  }, [index]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") setIndex((value) => Math.min(value + 1, steps.length - 1));
      if (event.key === "ArrowLeft") setIndex((value) => Math.max(value - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, steps.length]);

  if (!step) return null;

  const body = typeof step.body === "function" ? step.body(context) : step.body;
  const hasTarget = Boolean(step.target && rect);

  // Posição do cartão: abaixo do destaque, senão acima, senão no canto de baixo da tela.
  const margin = 12;
  const mobile = viewport.width < 640;
  let cardStyle: React.CSSProperties;

  if (!hasTarget || !rect) {
    cardStyle = mobile
      ? { top: "50%", left: margin, right: margin, transform: "translateY(-50%)" }
      : { top: "50%", left: "50%", transform: "translate(-50%, -50%)" };
  } else if (mobile) {
    // Elemento alto (rolado para o topo): usa o topo dele como referência, senão o centro.
    const anchor = rect.height > viewport.height * 0.5 ? rect.top : rect.top + rect.height / 2;
    cardStyle = anchor > viewport.height / 2 ? { top: margin, left: margin, right: margin } : { bottom: margin, left: margin, right: margin };
  } else {
    const below = rect.top + rect.height + PAD + margin;
    const above = rect.top - PAD - margin - cardSize.height;
    const left = Math.min(Math.max(rect.left + rect.width / 2 - cardSize.width / 2, margin), viewport.width - cardSize.width - margin);

    if (below + cardSize.height <= viewport.height - margin) {
      cardStyle = { top: below, left };
    } else if (above >= margin) {
      cardStyle = { top: above, left };
    } else {
      cardStyle = { bottom: margin, right: margin };
    }
  }

  return (
    <div aria-live="polite" className="fixed inset-0 z-[60]">
      {/* Bloqueia cliques na página enquanto o tutorial está aberto. */}
      <div className={hasTarget ? "absolute inset-0" : "absolute inset-0 bg-black/60"} />
      {hasTarget && rect ? (
        <div
          className="pointer-events-none absolute rounded-xl outline outline-4 outline-offset-0 outline-primary transition-all duration-200"
          style={{
            top: rect.top - PAD,
            left: rect.left - PAD,
            width: rect.width + PAD * 2,
            height: rect.height + PAD * 2,
            boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.65)"
          }}
        />
      ) : null}

      <div
        aria-describedby="tour-body"
        aria-labelledby="tour-title"
        aria-modal="true"
        className="absolute w-auto rounded-xl border bg-card p-5 text-card-foreground shadow-2xl sm:w-[24rem]"
        ref={cardRef}
        role="dialog"
        style={cardStyle}
      >
        <div className="mb-2 flex items-start justify-between gap-3">
          <p className="text-sm font-medium text-primary">
            Passo {index + 1} de {steps.length}
          </p>
          <button
            aria-label="Fechar tutorial"
            className="-mr-2 -mt-2 rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
            onClick={onClose}
            type="button"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <h2 className="text-lg font-semibold leading-snug" id="tour-title">
          {step.title}
        </h2>
        <p className="mt-2 max-h-[40vh] overflow-y-auto whitespace-pre-line text-base leading-relaxed text-muted-foreground" id="tour-body">
          {body}
        </p>

        <div className="mt-4 flex gap-1.5" aria-hidden="true">
          {steps.map((_, dot) => (
            <span className={`h-1.5 flex-1 rounded-full ${dot <= index ? "bg-primary" : "bg-muted"}`} key={dot} />
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          {!isLast ? (
            <button className="rounded-md px-2 py-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline" onClick={onClose} type="button">
              Pular tutorial
            </button>
          ) : (
            <span />
          )}
          <div className="ml-auto flex gap-2">
            {index > 0 ? (
              <Button onClick={() => setIndex(index - 1)} type="button" variant="secondary">
                <ArrowLeft className="h-4 w-4" /> Voltar
              </Button>
            ) : null}
            <Button onClick={() => (isLast ? onClose() : setIndex(index + 1))} ref={nextRef} type="button">
              {isLast ? (
                <>
                  <Check className="h-4 w-4" /> Entendi
                </>
              ) : (
                <>
                  Próximo <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

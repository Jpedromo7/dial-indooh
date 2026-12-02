"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, CloudSun, Sun } from "lucide-react";
import type {
  ClockConfig,
  CurrencyConfig,
  CurrencyQuote,
  FooterConfig,
  FootballData,
  FootballMatch,
  InstagramPost,
  NoticeConfig,
  RssConfig,
  RssItem,
  WeatherConfig,
  WeatherData
} from "@dialindooh/shared";
import { cn } from "@/lib/utils";

/**
 * Prévia dos conteúdos dinâmicos, com a mesma receita visual da TV (apps/tv/.../widgets/Layout.tsx):
 * foto inteira escurecida da esquerda para a direita, texto à esquerda, tarja na cor do conteúdo.
 * Tamanhos em cqw para a prévia ser a TV em miniatura (1920 de largura deitada, 1080 em pé).
 */

const WEEKDAYS = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
const WEEKDAYS_SHORT = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);
  return now;
}

export function WeatherIcon({ icon, className }: { icon: string; className?: string }) {
  const Icon =
    { sun: Sun, "cloud-sun": CloudSun, cloud: Cloud, fog: CloudFog, drizzle: CloudDrizzle, rain: CloudRain, snow: CloudSnow, storm: CloudLightning }[icon] ??
    CloudSun;
  return <Icon className={className} />;
}

const PortraitContext = createContext(false);

/** Tamanho em pixels da TV convertido para a prévia. */
function usePx() {
  const portrait = useContext(PortraitContext);
  return (px: number) => `${((px / (portrait ? 1080 : 1920)) * 100).toFixed(3)}cqw`;
}

function Frame({
  background,
  color,
  children,
  portrait,
  image,
  align = "bottom"
}: {
  background: string;
  color: string;
  children: React.ReactNode;
  portrait?: boolean;
  image?: string | null;
  align?: "bottom" | "center";
}) {
  const scale = portrait ? 100 / 1080 : 100 / 1920;
  const px = (value: number) => `${(value * scale).toFixed(3)}cqw`;
  return (
    <PortraitContext.Provider value={Boolean(portrait)}>
      <div
        className={cn("relative mx-auto overflow-hidden rounded-lg shadow-xl [container-type:inline-size]", portrait ? "aspect-[9/16] w-56" : "aspect-video w-full")}
        style={{ background: image ? "#0b0b0c" : background, color }}
      >
        {image ? (
          <>
            <img alt="" className="absolute inset-0 h-full w-full object-cover" src={image} />
            <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.6) 45%, rgba(0,0,0,0.38) 100%)" }} />
          </>
        ) : null}
        <div
          className={cn("absolute inset-0 flex flex-col items-start text-left", align === "bottom" ? "justify-end" : "justify-center")}
          style={{ padding: `${px(80)} ${px(110)} ${px(align === "bottom" ? 110 : 80)}` }}
        >
          {children}
        </div>
      </div>
    </PortraitContext.Provider>
  );
}

function accentFor(background: string, hasImage: boolean) {
  return hasImage ? background : "rgba(0,0,0,0.35)";
}

function Kicker({ label, accent }: { label: string; accent: string }) {
  const px = usePx();
  return (
    <span className="inline-block font-bold" style={{ background: accent, fontSize: px(34), marginBottom: px(34), padding: `${px(10)} ${px(22)}` }}>
      {label}
    </span>
  );
}

function Rule() {
  return <div className="h-px w-full bg-current opacity-25" />;
}

export function ClockPreview({ config, portrait }: { config: ClockConfig; portrait?: boolean }) {
  return (
    <Frame background={config.background} color={config.color} image={config.backgroundImageUrl} portrait={portrait}>
      <ClockBody logoUrl={config.logoUrl} />
    </Frame>
  );
}

function ClockBody({ logoUrl }: { logoUrl?: string | null }) {
  const px = usePx();
  const now = useNow();
  return (
    <>
      <p className="font-light" style={{ fontSize: px(56) }}>
        {WEEKDAYS[now.getDay()]}, {now.getDate()} de {MONTHS[now.getMonth()]}
      </p>
      <p className="font-extrabold tabular-nums leading-none" style={{ fontSize: px(300), letterSpacing: px(-6) }}>
        {now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
        <span className="font-light opacity-70" style={{ fontSize: px(110), letterSpacing: 0 }}>
          {" "}
          {String(now.getSeconds()).padStart(2, "0")}
        </span>
      </p>
      {logoUrl ? <img alt="" className="object-contain" src={logoUrl} style={{ height: px(110), marginTop: px(40), width: px(260) }} /> : null}
    </>
  );
}

export function CurrencyPreview({ config, quotes, portrait }: { config: CurrencyConfig; quotes: CurrencyQuote[]; portrait?: boolean }) {
  const list = quotes.length ? quotes : config.currencies.map((code) => ({ code, name: code, bid: 0, pctChange: 0 }));
  return (
    <Frame background={config.background} color={config.color} image={config.backgroundImageUrl} portrait={portrait}>
      <CurrencyBody accent={accentFor(config.background, Boolean(config.backgroundImageUrl))} quotes={list} />
    </Frame>
  );
}

function CurrencyBody({ quotes, accent }: { quotes: CurrencyQuote[]; accent: string }) {
  const px = usePx();
  return (
    <>
      <Kicker accent={accent} label={`Câmbio · ${new Date().toLocaleDateString("pt-BR")}`} />
      <div className="w-[72%]">
        {quotes.map((quote, index) => (
          <div key={quote.code}>
            {index > 0 ? <Rule /> : null}
            <div className="flex items-center justify-between" style={{ paddingBlock: px(26) }}>
              <span style={{ fontSize: px(58) }}>{quote.name}</span>
              <span className="flex items-center" style={{ gap: px(30) }}>
                <span className="font-extrabold tabular-nums" style={{ fontSize: px(96) }}>
                  R$ {quote.bid ? quote.bid.toLocaleString("pt-BR", { minimumFractionDigits: quote.code === "BTC" ? 0 : 2, maximumFractionDigits: quote.code === "BTC" ? 0 : 2 }) : "--"}
                </span>
                <span className={cn("text-right font-bold tabular-nums", quote.pctChange >= 0 ? "text-green-300" : "text-red-300")} style={{ fontSize: px(40), minWidth: px(170) }}>
                  {quote.pctChange >= 0 ? "+" : "−"}
                  {Math.abs(quote.pctChange).toFixed(2).replace(".", ",")}%
                </span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export function WeatherPreview({ config, weather, portrait }: { config: WeatherConfig; weather: WeatherData | null; portrait?: boolean }) {
  return (
    <Frame background={config.background} color={config.color} image={config.backgroundImageUrl} portrait={portrait}>
      {weather ? <WeatherBody accent={accentFor(config.background, Boolean(config.backgroundImageUrl))} weather={weather} /> : <p className="opacity-80">Informe a cidade para ver a prévia.</p>}
    </Frame>
  );
}

function WeatherBody({ weather, accent }: { weather: WeatherData; accent: string }) {
  const px = usePx();
  return (
    <>
      <Kicker accent={accent} label={`Tempo em ${weather.city}`} />
      <div className="flex items-end" style={{ gap: px(50) }}>
        <span className="font-extrabold leading-none" style={{ fontSize: px(280), letterSpacing: px(-8) }}>
          {weather.temperature}°
        </span>
        <div style={{ paddingBottom: px(40) }}>
          <p className="font-bold" style={{ fontSize: px(64) }}>
            {weather.description}
          </p>
          <p className="opacity-80" style={{ fontSize: px(42) }}>
            máx {weather.max}° · mín {weather.min}° · sensação {weather.apparentTemperature}°
          </p>
        </div>
      </div>
      {weather.forecast?.length ? (
        <div className="flex" style={{ gap: px(70), marginTop: px(50) }}>
          {weather.forecast.map((day) => (
            <div className="border-l-current" key={day.date} style={{ borderLeftStyle: "solid", borderLeftWidth: px(3), paddingLeft: px(22) }}>
              <p className="font-bold opacity-80" style={{ fontSize: px(34) }}>
                {WEEKDAYS[new Date(`${day.date}T12:00:00`).getDay()]?.slice(0, 3)}
              </p>
              <p className="font-bold" style={{ fontSize: px(44) }}>
                {day.max}° <span className="font-normal opacity-70">{day.min}°</span>
              </p>
              <p className="opacity-80" style={{ fontSize: px(30) }}>
                {day.description}
              </p>
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
}

export function RssPreview({ config, items, portrait }: { config: RssConfig; items: RssItem[]; portrait?: boolean }) {
  const item = items[0];
  return (
    <Frame background={config.background} color={config.color} image={item ? (item.imageUrl ?? config.backgroundImageUrl) : config.backgroundImageUrl} portrait={portrait}>
      {item ? <RssBody config={config} item={item} portrait={portrait} total={items.length} /> : <p className="opacity-80">Informe um feed RSS válido para ver a prévia.</p>}
    </Frame>
  );
}

function RssBody({ config, item, portrait, total }: { config: RssConfig; item: RssItem; portrait?: boolean; total: number }) {
  const px = usePx();
  return (
    <>
      <div className="flex items-center" style={{ gap: px(20), marginBottom: px(30) }}>
        {config.logoUrl ? <img alt="" className="object-contain" src={config.logoUrl} style={{ height: px(56), width: px(150) }} /> : null}
        <span className="font-bold" style={{ background: config.background, fontSize: px(34), padding: `${px(10)} ${px(22)}` }}>
          {config.source || "Notícias"}
        </span>
        {item.publishedAt ? (
          <span className="opacity-75" style={{ fontSize: px(32) }}>
            {timeAgo(item.publishedAt)}
          </span>
        ) : null}
      </div>
      <p className={cn("font-extrabold", portrait ? "line-clamp-5" : "line-clamp-3")} style={{ fontSize: px(78), lineHeight: px(90), maxWidth: portrait ? "100%" : "82%" }}>
        {item.title}
      </p>
      {item.description ? (
        <p className="line-clamp-2 opacity-85" style={{ fontSize: px(40), lineHeight: px(52), marginTop: px(20), maxWidth: portrait ? "100%" : "70%" }}>
          {item.description}
        </p>
      ) : null}
      {total > 1 ? (
        <div className="flex" style={{ gap: px(10), marginTop: px(36) }}>
          {Array.from({ length: total }, (_, index) => (
            <span className="bg-current" key={index} style={{ height: px(6), opacity: index === 0 ? 1 : 0.3, width: px(index === 0 ? 60 : 24) }} />
          ))}
        </div>
      ) : null}
    </>
  );
}

export function NoticePreview({ config, portrait }: { config: NoticeConfig; portrait?: boolean }) {
  return (
    <Frame align="center" background={config.background} color={config.color} image={config.backgroundImageUrl} portrait={portrait}>
      <NoticeBody config={config} />
    </Frame>
  );
}

function NoticeBody({ config }: { config: NoticeConfig }) {
  const px = usePx();
  return (
    <>
      {config.imageUrl ? <img alt="" className="object-contain" src={config.imageUrl} style={{ height: px(260), marginBottom: px(40), width: px(520) }} /> : null}
      <p className="max-w-[85%] font-extrabold" style={{ fontSize: px(110), letterSpacing: px(-2), lineHeight: px(120) }}>
        {config.text || "Seu aviso aqui"}
      </p>
      {config.subtitle ? (
        <p className="max-w-[75%] opacity-90" style={{ fontSize: px(52), marginTop: px(30) }}>
          {config.subtitle}
        </p>
      ) : null}
    </>
  );
}

export function InstagramPreview({
  background,
  color,
  username,
  profileImageUrl,
  posts,
  count,
  portrait
}: {
  background: string;
  color: string;
  username: string | null;
  profileImageUrl: string | null;
  posts: InstagramPost[];
  count: number;
  portrait?: boolean;
}) {
  const shown = posts.slice(0, count);
  return (
    <Frame align="center" background={background} color={color} portrait={portrait}>
      <div className="mb-3 flex items-center gap-2">
        {profileImageUrl ? <img alt="" className="h-9 w-9 rounded-full object-cover" src={profileImageUrl} /> : <span className="h-9 w-9 rounded-full bg-white/20" />}
        <span className="font-semibold">@{username ?? "suaconta"}</span>
      </div>
      <div className={cn("grid w-full gap-2", count === 3 && !portrait ? "grid-cols-3" : "grid-cols-1")}>
        {(shown.length ? shown : Array.from({ length: count }, (_, index) => ({ id: String(index), imageUrl: "", caption: "Postagem" }))).map((post) => (
          <div className="overflow-hidden rounded bg-white/10" key={post.id}>
            {post.imageUrl ? <img alt="" className="aspect-square w-full object-cover" src={post.imageUrl} /> : <div className="aspect-square w-full bg-white/10" />}
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function FooterPreview({ config, weather }: { config: FooterConfig; weather?: WeatherData | null }) {
  const now = useNow();
  const duration = config.speed === "fast" ? 10 : config.speed === "slow" ? 30 : 18;

  return (
    <div className="overflow-hidden rounded-lg border bg-black">
      <div className="flex aspect-[16/7] items-center justify-center text-sm text-muted-foreground">Conteúdo do terminal</div>
      <div className="flex h-12 items-center gap-3 px-3" style={{ background: config.background, color: config.color }}>
        {config.logoUrl ? <img alt="" className="h-8 max-w-[6rem] object-contain" src={config.logoUrl} /> : null}
        {config.showPhrase ? (
          <div className="relative flex-1 overflow-hidden whitespace-nowrap">
            <span className="inline-block animate-[ticker_linear_infinite] font-medium" style={{ animationDuration: `${duration}s` }}>
              {config.phrase || "Sua frase aqui"}
            </span>
          </div>
        ) : (
          <div className="flex-1" />
        )}
        {config.showWeather && weather ? (
          <span className="flex items-center gap-1 text-sm font-semibold">
            {config.showIcons ? <WeatherIcon className="h-4 w-4" icon={weather.icon} /> : null}
            {weather.temperature}°
          </span>
        ) : null}
        {config.showDate ? <span className="text-sm">{now.toLocaleDateString("pt-BR")}</span> : null}
        {config.showTime ? <span className="text-sm font-bold tabular-nums">{now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</span> : null}
      </div>
    </div>
  );
}

/* ---------- Tipos adicionais ---------- */

const QUIZ_THEMES = new Set(["charadas", "piadas", "quiz"]);

function defaultQuoteTitle(theme: string | undefined) {
  switch (theme) {
    case "charadas":
      return "O que é, o que é?";
    case "piadas":
      return "Pra descontrair";
    case "quiz":
      return "Você sabe?";
    case "curiosidades":
      return "Você sabia?";
    case "saude":
      return "Dica de saúde";
    default:
      return "Frase do dia";
  }
}

export function QuotePreview({
  config,
  text,
  answer,
  author,
  portrait
}: {
  config: { title?: string | null; theme?: string; background: string; color: string; backgroundImageUrl?: string | null };
  text: string;
  answer?: string | null;
  author?: string | null;
  portrait?: boolean;
}) {
  return (
    <Frame background={config.background} color={config.color} image={config.backgroundImageUrl} portrait={portrait}>
      <QuoteBody answer={answer} author={author} config={config} text={text} />
    </Frame>
  );
}

function QuoteBody({
  config,
  text,
  answer,
  author
}: {
  config: { title?: string | null; theme?: string; background: string; backgroundImageUrl?: string | null };
  text: string;
  answer?: string | null;
  author?: string | null;
}) {
  const px = usePx();
  const accent = accentFor(config.background, Boolean(config.backgroundImageUrl));
  const label = config.title || defaultQuoteTitle(config.theme);

  if (answer || QUIZ_THEMES.has(config.theme ?? "")) {
    return (
      <>
        <Kicker accent={accent} label={label} />
        <p className="max-w-[85%] font-extrabold" style={{ fontSize: px(84), lineHeight: px(98) }}>
          {text}
        </p>
        {answer ? (
          <p className="max-w-[85%] font-serif italic" style={{ fontSize: px(76), lineHeight: px(92), marginTop: px(44) }} title="Na TV, a resposta aparece na metade do tempo">
            {answer}
          </p>
        ) : null}
      </>
    );
  }

  return (
    <>
      <Kicker accent={accent} label={label} />
      <p className="max-w-[82%] font-serif" style={{ fontSize: px(text.length > 110 ? 68 : 84), lineHeight: px(text.length > 110 ? 86 : 104) }}>
        {text}
      </p>
      {author ? (
        <p className="font-semibold opacity-85" style={{ fontSize: px(40), marginTop: px(30) }}>
          {author}
        </p>
      ) : null}
    </>
  );
}

function countdownParts(target: string, now: Date) {
  const diff = Math.max(0, new Date(target).getTime() - now.getTime());
  return {
    done: diff === 0,
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1000)
  };
}

type CountdownPreviewConfig = {
  title: string;
  target: string;
  finishedText?: string | null;
  repeatYearly?: boolean;
  background: string;
  color: string;
  imageUrl?: string | null;
  backgroundImageUrl?: string | null;
};

export function CountdownPreview({ config, portrait }: { config: CountdownPreviewConfig; portrait?: boolean }) {
  return (
    <Frame background={config.background} color={config.color} image={config.backgroundImageUrl} portrait={portrait}>
      <CountdownBody config={config} />
    </Frame>
  );
}

function CountdownBody({ config }: { config: CountdownPreviewConfig }) {
  const px = usePx();
  const now = useNow();
  const target = config.repeatYearly ? nextYearly(config.target, now) : config.target;
  const year = target ? String(new Date(new Date(target).getTime() - 3 * 3_600_000).getUTCFullYear()) : "";
  const title = (config.title || "Contagem regressiva").replaceAll("{ano}", year);
  const parts = countdownParts(target, now);
  const boxes: Array<[number, string]> = [
    [parts.days, "dias"],
    [parts.hours, "horas"],
    [parts.minutes, "min"],
    [parts.seconds, "seg"]
  ];

  return (
    <>
      {config.imageUrl ? <img alt="" className="object-contain" src={config.imageUrl} style={{ height: px(200), marginBottom: px(30), width: px(460) }} /> : null}
      <Kicker accent={accentFor(config.background, Boolean(config.backgroundImageUrl))} label={title} />
      {parts.done ? (
        <p className="font-extrabold" style={{ fontSize: px(130) }}>
          {(config.finishedText || "Chegou o grande dia!").replaceAll("{ano}", year)}
        </p>
      ) : (
        <div className="flex items-end" style={{ gap: px(56) }}>
          {boxes.map(([value, label], index) => (
            <span className="flex items-baseline" key={label} style={{ gap: px(12) }}>
              <span className="font-extrabold tabular-nums leading-none" style={{ fontSize: px(index === 0 ? 230 : 150), letterSpacing: px(-4) }}>
                {index === 0 ? String(value) : String(value).padStart(2, "0")}
              </span>
              <span className="font-semibold opacity-80" style={{ fontSize: px(40) }}>
                {label}
              </span>
            </span>
          ))}
        </div>
      )}
    </>
  );
}

/** Mesma regra do servidor (rollCountdownYear): um dia depois da data, conta para a do ano seguinte. */
function nextYearly(iso: string, now: Date) {
  const target = new Date(iso);
  if (Number.isNaN(target.getTime())) return iso;
  while (target.getTime() + 86_400_000 < now.getTime()) target.setUTCFullYear(target.getUTCFullYear() + 1);
  return target.toISOString();
}

type HolidayRow = { date: string; name: string; weekday: string; daysUntil: number };

export function HolidaysPreview({
  config,
  holidays,
  portrait
}: {
  config: { title?: string | null; background: string; color: string; backgroundImageUrl?: string | null };
  holidays: HolidayRow[];
  portrait?: boolean;
}) {
  return (
    <Frame background={config.background} color={config.color} image={config.backgroundImageUrl} portrait={portrait}>
      <HolidaysBody config={config} holidays={holidays} />
    </Frame>
  );
}

function HolidaysBody({ config, holidays }: { config: { title?: string | null; background: string; backgroundImageUrl?: string | null }; holidays: HolidayRow[] }) {
  const px = usePx();
  return (
    <>
      <Kicker accent={accentFor(config.background, Boolean(config.backgroundImageUrl))} label={config.title || "Próximos feriados"} />
      <div className="w-[74%]">
        {holidays.map((holiday, index) => (
          <div key={holiday.date}>
            {index > 0 ? <Rule /> : null}
            <div className="flex items-center" style={{ gap: px(40), paddingBlock: px(22) }}>
              <span className="font-extrabold tabular-nums" style={{ fontSize: px(56), width: px(170) }}>
                {holiday.date.slice(8, 10)}/{holiday.date.slice(5, 7)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-bold" style={{ fontSize: px(50) }}>
                  {holiday.name}
                </span>
                <span className="block opacity-75" style={{ fontSize: px(32) }}>
                  {holiday.weekday}
                </span>
              </span>
              <span className="font-semibold opacity-90" style={{ fontSize: px(40) }}>
                {holiday.daysUntil === 0 ? "hoje" : holiday.daysUntil === 1 ? "amanhã" : `daqui ${holiday.daysUntil} dias`}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

type BirthdaysPreviewConfig = {
  title?: string | null;
  background: string;
  color: string;
  backgroundImageUrl?: string | null;
  people: Array<{ name: string; day: number; month: number; role?: string | null }>;
};

export function BirthdaysPreview({ config, portrait }: { config: BirthdaysPreviewConfig; portrait?: boolean }) {
  return (
    <Frame background={config.background} color={config.color} image={config.backgroundImageUrl} portrait={portrait}>
      <BirthdaysBody config={config} />
    </Frame>
  );
}

function BirthdaysBody({ config }: { config: BirthdaysPreviewConfig }) {
  const px = usePx();
  const now = new Date();
  const month = now.getMonth() + 1;
  const people = config.people.filter((person) => person.month === month).sort((left, right) => left.day - right.day);
  const columns = people.length > 6 ? 3 : people.length > 3 ? 2 : 1;

  return (
    <>
      <Kicker accent={accentFor(config.background, Boolean(config.backgroundImageUrl))} label={config.title || `Aniversariantes de ${MONTHS[month - 1]}`} />
      {people.length === 0 ? <p className="opacity-80">Nenhum aniversariante neste mês (não aparece na TV).</p> : null}
      <div className="grid w-[90%]" style={{ columnGap: px(60), gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, rowGap: px(26) }}>
        {people.slice(0, 18).map((person) => {
          const isToday = person.day === now.getDate();
          return (
            <div key={`${person.name}-${person.day}`} style={{ borderLeft: `${px(isToday ? 8 : 3)} solid currentColor`, paddingLeft: px(22) }}>
              <p className="truncate font-extrabold" style={{ fontSize: px(isToday ? 54 : 44) }}>
                {person.name}
              </p>
              <p className="truncate opacity-80" style={{ fontSize: px(30) }}>
                {isToday ? "Hoje! Parabéns" : `Dia ${person.day}`}
                {person.role ? ` · ${person.role}` : ""}
              </p>
            </div>
          );
        })}
      </div>
    </>
  );
}

export function QrPreview({
  config,
  qrImage,
  portrait
}: {
  config: { title: string; subtitle?: string | null; background: string; color: string; backgroundImageUrl?: string | null };
  qrImage: string | null;
  portrait?: boolean;
}) {
  return (
    <Frame align="center" background={config.background} color={config.color} image={config.backgroundImageUrl} portrait={portrait}>
      <div className={cn("flex", portrait ? "flex-col items-start gap-4" : "flex-row items-center gap-8")}>
        <div className="bg-white p-2">{qrImage ? <img alt="QR Code" className="h-32 w-32" src={qrImage} /> : <div className="h-32 w-32 bg-slate-200" />}</div>
        <div>
          <p className="font-extrabold" style={{ fontSize: portrait ? 20 : 30 }}>
            {config.title || "Aponte a câmera"}
          </p>
          {config.subtitle ? <p className="mt-2 opacity-90">{config.subtitle}</p> : null}
        </div>
      </div>
    </Frame>
  );
}

type FootballPreviewConfig = { view?: "jogos" | "tabela"; title?: string | null; background: string; color: string; backgroundImageUrl?: string | null };

export function FootballPreview({ config, data, portrait }: { config: FootballPreviewConfig; data: FootballData | null; portrait?: boolean }) {
  return (
    <Frame align="center" background={config.background} color={config.color} image={config.backgroundImageUrl} portrait={portrait}>
      {data ? <FootballBody config={config} data={data} /> : <p className="opacity-80">Carregando jogos...</p>}
    </Frame>
  );
}

function FootballBody({ config, data }: { config: FootballPreviewConfig; data: FootballData }) {
  const px = usePx();
  const accent = accentFor(config.background, Boolean(config.backgroundImageUrl));

  if (config.view === "tabela") {
    const table = data.standings.slice(0, 20);
    const half = Math.ceil(table.length / 2);
    return (
      <>
        <Kicker accent={accent} label={config.title || "Classificação"} />
        <div className="flex w-full items-start" style={{ gap: px(70) }}>
          {[table.slice(0, half), table.slice(half)].map((column, columnIndex) => (
            <div className="flex-1" key={columnIndex}>
              {column.map((team) => (
                <div className="flex items-center border-t border-white/20" key={team.short || team.name} style={{ fontSize: px(34), paddingBlock: px(9) }}>
                  <span className="font-extrabold tabular-nums" style={{ width: px(62) }}>
                    {team.rank}
                  </span>
                  {team.logo ? <img alt="" className="object-contain" src={team.logo} style={{ height: px(42), marginRight: px(16), width: px(42) }} /> : null}
                  <span className="min-w-0 flex-1 truncate font-semibold">{team.name}</span>
                  <span className="text-right font-extrabold tabular-nums" style={{ width: px(80) }}>
                    {team.points}
                  </span>
                  <span className="text-right tabular-nums opacity-80" style={{ width: px(80) }}>
                    {team.played}
                  </span>
                  <span className="text-right tabular-nums opacity-80" style={{ width: px(80) }}>
                    {team.goalDiff > 0 ? `+${team.goalDiff}` : team.goalDiff}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <Kicker accent={accent} label={config.title || "Jogos da rodada"} />
      <div className="w-[86%]">
        {data.matches.slice(0, 8).map((match, index) => (
          <div key={match.id}>
            {index > 0 ? <Rule /> : null}
            <MatchRow match={match} />
          </div>
        ))}
      </div>
    </>
  );
}

function MatchRow({ match }: { match: FootballMatch }) {
  const px = usePx();
  const live = match.state === "in";
  const logo = (src: string | null) => (src ? <img alt="" className="object-contain" src={src} style={{ height: px(50), width: px(50) }} /> : <span style={{ width: px(50) }} />);
  const start = new Date(match.startsAt);
  const isToday = start.toDateString() === new Date().toDateString();
  const hour = start.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }).replace(":", "h");
  return (
    <div className="flex items-center" style={{ gap: px(22), paddingBlock: px(12) }}>
      <span className="min-w-0 flex-1 truncate text-right font-semibold" style={{ fontSize: px(40) }}>
        {match.home.name}
      </span>
      {logo(match.home.logo)}
      <span className="text-center font-extrabold tabular-nums" style={{ fontSize: px(44), width: px(170) }}>
        {match.state === "pre" ? "×" : `${match.home.score ?? 0} – ${match.away.score ?? 0}`}
      </span>
      {logo(match.away.logo)}
      <span className="min-w-0 flex-1 truncate font-semibold" style={{ fontSize: px(40) }}>
        {match.away.name}
      </span>
      <span className={cn("text-right", live ? "font-extrabold text-red-300" : "opacity-80")} style={{ fontSize: px(32), width: px(230) }}>
        {match.state === "pre" ? `${isToday ? "hoje" : WEEKDAYS_SHORT[start.getDay()]} ${hour}` : live ? `Ao vivo ${match.clock ?? ""}` : (match.clock ?? "Encerrado")}
      </span>
    </div>
  );
}

function timeAgo(iso: string) {
  const minutes = Math.round((Date.now() - new Date(iso).getTime()) / 60_000);
  if (!Number.isFinite(minutes) || minutes < 0) return "";
  if (minutes < 60) return `há ${Math.max(1, minutes)} min`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `há ${hours} h`;
  const days = Math.round(hours / 24);
  return days === 1 ? "ontem" : `há ${days} dias`;
}

import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import type { ClockConfig, CurrencyConfig, InstagramConfig, NoticeConfig, RssConfig, WeatherConfig } from "@dialindooh/shared";
import { getZonedNow } from "@dialindooh/shared";
import type { TvItem } from "../../types/signage";
import { accentFor, Frame, Kicker, Rule, useScale } from "./Layout";

const WEEKDAYS = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

/** Só o rodapé usa (opção "mostrar ícones"). Os conteúdos em tela cheia não usam emoji. */
export const WEATHER_EMOJI: Record<string, string> = {
  sun: "☀️",
  "cloud-sun": "⛅",
  cloud: "☁️",
  fog: "🌫️",
  drizzle: "🌦️",
  rain: "🌧️",
  snow: "❄️",
  storm: "⛈️"
};

export function useClock(timezone: string, intervalMs = 1000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);

  const zoned = getZonedNow(timezone, now);
  const hours = Math.floor(zoned.minutes / 60);
  const minutes = zoned.minutes % 60;
  const [year, month, day] = zoned.date.split("-");
  return {
    weekday: WEEKDAYS[zoned.weekday] ?? "",
    date: `${day}/${month}/${year}`,
    longDate: `${Number(day)} de ${MONTHS[Number(month) - 1] ?? ""}`,
    time: `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`,
    seconds: String(now.getSeconds()).padStart(2, "0")
  };
}

export function ClockWidget({ item, timezone }: { item: TvItem; timezone: string }) {
  const config = (item.config ?? {}) as ClockConfig;
  const scale = useScale();
  const clock = useClock(timezone);
  const color = config.color ?? "#ffffff";

  return (
    <Frame background={config.background ?? "#1d4ed8"} image={config.backgroundImageUrl}>
      <Text style={{ color, fontSize: 56 * scale, fontWeight: "300" }}>
        {clock.weekday}, {clock.longDate}
      </Text>
      <Text style={{ color, fontSize: 300 * scale, fontVariant: ["tabular-nums"], fontWeight: "800", includeFontPadding: false, letterSpacing: -6 * scale, lineHeight: 300 * scale }}>
        {clock.time}
        <Text style={{ fontSize: 110 * scale, fontWeight: "300", letterSpacing: 0, opacity: 0.7 }}> {clock.seconds}</Text>
      </Text>
      {config.logoUrl ? (
        <Image resizeMode="contain" source={{ uri: config.logoUrl }} style={{ height: 110 * scale, marginTop: 40 * scale, width: 260 * scale }} />
      ) : null}
    </Frame>
  );
}

export function CurrencyWidget({ item, timezone }: { item: TvItem; timezone: string }) {
  const config = (item.config ?? {}) as CurrencyConfig;
  const quotes = item.data?.quotes ?? [];
  const scale = useScale();
  const clock = useClock(timezone, 60_000);
  const color = config.color ?? "#ffffff";
  const background = config.background ?? "#6d28d9";

  return (
    <Frame background={background} image={config.backgroundImageUrl}>
      <Kicker accent={accentFor(background, Boolean(config.backgroundImageUrl))} color={color} label={`Câmbio · ${clock.date}`} />
      <View style={{ width: "72%" }}>
        {quotes.map((quote, index) => (
          <View key={quote.code}>
            {index > 0 ? <Rule color={color} /> : null}
            <View style={[styles.spread, { paddingVertical: 26 * scale }]}>
              <Text style={{ color, fontSize: 58 * scale, fontWeight: "400" }}>{quote.name}</Text>
              <View style={[styles.row, { gap: 30 * scale }]}>
                <Text style={{ color, fontSize: 96 * scale, fontVariant: ["tabular-nums"], fontWeight: "800" }}>R$ {formatMoney(quote.bid, quote.code === "BTC" ? 0 : 2)}</Text>
                <Text style={{ color: quote.pctChange >= 0 ? "#86efac" : "#fca5a5", fontSize: 40 * scale, fontVariant: ["tabular-nums"], fontWeight: "700", minWidth: 170 * scale, textAlign: "right" }}>
                  {quote.pctChange >= 0 ? "+" : "−"}
                  {Math.abs(quote.pctChange).toFixed(2).replace(".", ",")}%
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </Frame>
  );
}

export function WeatherWidget({ item }: { item: TvItem }) {
  const config = (item.config ?? {}) as WeatherConfig;
  const weather = item.data?.weather;
  const scale = useScale();
  const color = config.color ?? "#ffffff";
  const background = config.background ?? "#0369a1";

  if (!weather) {
    return (
      <Frame background={background} image={config.backgroundImageUrl}>
        <Text style={{ color, fontSize: 48 * scale }}>Previsão indisponível</Text>
      </Frame>
    );
  }

  return (
    <Frame background={background} image={config.backgroundImageUrl}>
      <Kicker accent={accentFor(background, Boolean(config.backgroundImageUrl))} color={color} label={`Tempo em ${weather.city}`} />
      <View style={[styles.row, { alignItems: "flex-end", gap: 50 * scale }]}>
        <Text style={{ color, fontSize: 280 * scale, fontWeight: "800", includeFontPadding: false, letterSpacing: -8 * scale, lineHeight: 270 * scale }}>{weather.temperature}°</Text>
        <View style={{ paddingBottom: 40 * scale }}>
          <Text style={{ color, fontSize: 64 * scale, fontWeight: "700" }}>{weather.description}</Text>
          <Text style={{ color, fontSize: 42 * scale, opacity: 0.8 }}>
            máx {weather.max}° · mín {weather.min}° · sensação {weather.apparentTemperature}°
          </Text>
        </View>
      </View>
      {weather.forecast?.length ? (
        <View style={[styles.row, { gap: 70 * scale, marginTop: 50 * scale }]}>
          {weather.forecast.map((day) => (
            <View key={day.date} style={{ borderLeftColor: color, borderLeftWidth: 3 * scale, paddingLeft: 22 * scale }}>
              <Text style={{ color, fontSize: 34 * scale, fontWeight: "700", opacity: 0.8 }}>{WEEKDAYS[new Date(`${day.date}T12:00:00`).getDay()]?.slice(0, 3)}</Text>
              <Text style={{ color, fontSize: 44 * scale, fontWeight: "700" }}>
                {day.max}° <Text style={{ fontWeight: "400", opacity: 0.7 }}>{day.min}°</Text>
              </Text>
              <Text style={{ color, fontSize: 30 * scale, opacity: 0.8 }}>{day.description}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </Frame>
  );
}

export function RssWidget({ item, portrait }: { item: TvItem; portrait: boolean }) {
  const config = (item.config ?? {}) as RssConfig;
  const items = item.data?.rss ?? [];
  const scale = useScale();
  const color = config.color ?? "#ffffff";
  const background = config.background ?? "#111827";
  const [index, setIndex] = useState(0);
  const perItemMs = Math.max(5000, (item.durationSeconds * 1000) / Math.max(1, items.length));

  useEffect(() => {
    setIndex(0);
    if (items.length < 2) return undefined;
    const timer = setInterval(() => setIndex((current) => (current + 1) % items.length), perItemMs);
    return () => clearInterval(timer);
  }, [items.length, perItemMs]);

  const news = items[index];

  if (!news) {
    return <Frame background={background} image={config.backgroundImageUrl}>{null}</Frame>;
  }

  // Foto da notícia ocupa a tela toda; manchete embaixo, como em telejornal.
  return (
    <Frame background={background} image={news.imageUrl ?? config.backgroundImageUrl}>
      <View style={[styles.row, { gap: 20 * scale, marginBottom: 30 * scale }]}>
        {config.logoUrl ? <Image resizeMode="contain" source={{ uri: config.logoUrl }} style={{ height: 56 * scale, width: 150 * scale }} /> : null}
        <View style={{ backgroundColor: background, paddingHorizontal: 22 * scale, paddingVertical: 10 * scale }}>
          <Text style={{ color, fontSize: 34 * scale, fontWeight: "700" }}>{config.source || "Notícias"}</Text>
        </View>
        {news.publishedAt ? <Text style={{ color, fontSize: 32 * scale, opacity: 0.75 }}>{timeAgo(news.publishedAt)}</Text> : null}
      </View>
      <Text numberOfLines={portrait ? 5 : 3} style={{ color, fontSize: 78 * scale, fontWeight: "800", lineHeight: 90 * scale, maxWidth: portrait ? "100%" : "82%" }}>
        {news.title}
      </Text>
      {news.description ? (
        <Text numberOfLines={2} style={{ color, fontSize: 40 * scale, lineHeight: 52 * scale, marginTop: 20 * scale, maxWidth: portrait ? "100%" : "70%", opacity: 0.85 }}>
          {news.description}
        </Text>
      ) : null}
      {items.length > 1 ? (
        <View style={[styles.row, { gap: 10 * scale, marginTop: 36 * scale }]}>
          {items.map((entry, position) => (
            <View
              key={`${entry.title}-${position}`}
              style={{ backgroundColor: color, height: 6 * scale, opacity: position === index ? 1 : 0.3, width: (position === index ? 60 : 24) * scale }}
            />
          ))}
        </View>
      ) : null}
    </Frame>
  );
}

export function NoticeWidget({ item }: { item: TvItem }) {
  const config = (item.config ?? {}) as NoticeConfig;
  const scale = useScale();
  const color = config.color ?? "#ffffff";

  return (
    <Frame align="center" background={config.background ?? "#b91c1c"} image={config.backgroundImageUrl}>
      {config.imageUrl ? <Image resizeMode="contain" source={{ uri: config.imageUrl }} style={{ height: 260 * scale, marginBottom: 40 * scale, width: 520 * scale }} /> : null}
      <Text style={{ color, fontSize: 110 * scale, fontWeight: "800", letterSpacing: -2 * scale, lineHeight: 120 * scale, maxWidth: "85%" }}>{config.text}</Text>
      {config.subtitle ? <Text style={{ color, fontSize: 52 * scale, marginTop: 30 * scale, maxWidth: "75%", opacity: 0.9 }}>{config.subtitle}</Text> : null}
    </Frame>
  );
}

export function InstagramWidget({ item, portrait }: { item: TvItem; portrait: boolean }) {
  const config = (item.config ?? {}) as InstagramConfig;
  const posts = item.data?.posts ?? [];
  const scale = useScale();
  const color = config.color ?? "#ffffff";
  const single = posts.length === 1 || portrait;
  const shown = portrait ? posts.slice(0, 1) : posts;

  return (
    <Frame align="center" background={config.background ?? "#111827"}>
      <View style={[styles.row, { gap: 20 * scale, marginBottom: 30 * scale }]}>
        {config.profileImageUrl ? <Image source={{ uri: config.profileImageUrl }} style={{ borderRadius: 50 * scale, height: 90 * scale, width: 90 * scale }} /> : null}
        <Text style={{ color, fontSize: 56 * scale, fontWeight: "800" }}>@{config.username ?? "instagram"}</Text>
      </View>
      <View style={[styles.row, { gap: 30 * scale }]}>
        {shown.map((post) => (
          <View key={post.id} style={{ width: single ? 700 * scale : 520 * scale }}>
            <Image resizeMode="cover" source={{ uri: post.imageUrl }} style={{ aspectRatio: 1, borderRadius: 8 * scale, width: "100%" }} />
            {single && post.caption ? (
              <Text numberOfLines={2} style={{ color, fontSize: 34 * scale, marginTop: 20 * scale }}>
                {post.caption}
              </Text>
            ) : null}
          </View>
        ))}
      </View>
    </Frame>
  );
}

function formatMoney(value: number, decimals: number) {
  return value.toFixed(decimals).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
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

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    flexDirection: "row"
  },
  spread: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  }
});

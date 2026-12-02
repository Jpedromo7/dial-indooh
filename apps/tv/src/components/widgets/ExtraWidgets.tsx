import { useEffect, useRef, useState } from "react";
import { Animated, Image, StyleSheet, Text, View } from "react-native";
import {
  getZonedNow,
  type BirthdaysConfig,
  type CountdownConfig,
  type FootballConfig,
  type FootballMatch,
  type HolidaysConfig,
  type QrCodeConfig,
  type QuoteConfig
} from "@dialindooh/shared";
import type { TvItem } from "../../types/signage";
import { accentFor, Frame, Kicker, Rule, SERIF, useScale } from "./Layout";

const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const WEEKDAYS_SHORT = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

const QUIZ_THEMES = new Set(["charadas", "piadas", "quiz"]);

export function QuoteWidget({ item }: { item: TvItem }) {
  const config = (item.config ?? {}) as QuoteConfig;
  const scale = useScale();
  const color = config.color ?? "#ffffff";
  const background = config.background ?? "#0f766e";
  const quote = item.data?.quote;
  const text = quote?.text ?? "";
  const answer = quote?.answer ?? null;
  const isQandA = Boolean(answer) || QUIZ_THEMES.has(config.theme);
  const reveal = useReveal(Boolean(answer), item.durationSeconds);
  const kicker = config.title || defaultQuoteTitle(config.theme);

  if (isQandA) {
    return (
      <Frame background={background} image={config.backgroundImageUrl}>
        <Kicker accent={accentFor(background, Boolean(config.backgroundImageUrl))} color={color} label={kicker} />
        <Text style={{ color, fontSize: 84 * scale, fontWeight: "800", lineHeight: 98 * scale, maxWidth: "85%" }}>{text}</Text>
        {answer ? (
          <Animated.View style={{ marginTop: 44 * scale, opacity: reveal, transform: [{ translateY: reveal.interpolate({ inputRange: [0, 1], outputRange: [30 * scale, 0] }) }] }}>
            <Text style={{ color, fontFamily: SERIF, fontSize: 76 * scale, fontStyle: "italic", lineHeight: 92 * scale, maxWidth: "85%" }}>{answer}</Text>
          </Animated.View>
        ) : null}
      </Frame>
    );
  }

  return (
    <Frame background={background} image={config.backgroundImageUrl}>
      <Kicker accent={accentFor(background, Boolean(config.backgroundImageUrl))} color={color} label={kicker} />
      <Text style={{ color, fontFamily: SERIF, fontSize: (text.length > 110 ? 68 : 84) * scale, lineHeight: (text.length > 110 ? 86 : 104) * scale, maxWidth: "82%" }}>{text}</Text>
      {quote?.author ? (
        <Text style={{ color, fontSize: 40 * scale, fontWeight: "600", marginTop: 30 * scale, opacity: 0.85 }}>{quote.author}</Text>
      ) : null}
    </Frame>
  );
}

/** Resposta aparece na metade do tempo de exibição. */
function useReveal(enabled: boolean, durationSeconds: number) {
  const value = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    value.setValue(0);
    if (!enabled) return undefined;
    const delay = Math.max(4000, (durationSeconds * 1000) / 2);
    const timer = setTimeout(() => Animated.timing(value, { duration: 450, toValue: 1, useNativeDriver: true }).start(), delay);
    return () => clearTimeout(timer);
  }, [durationSeconds, enabled, value]);
  return value;
}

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

export function CountdownWidget({ item }: { item: TvItem }) {
  const config = (item.config ?? {}) as CountdownConfig;
  const scale = useScale();
  const color = config.color ?? "#ffffff";
  const background = config.background ?? "#be123c";
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const diff = Math.max(0, new Date(config.target).getTime() - now);
  const parts: Array<[number, string]> = [
    [Math.floor(diff / 86_400_000), "dias"],
    [Math.floor((diff % 86_400_000) / 3_600_000), "horas"],
    [Math.floor((diff % 3_600_000) / 60_000), "min"],
    [Math.floor((diff % 60_000) / 1000), "seg"]
  ];

  return (
    <Frame background={background} image={config.backgroundImageUrl}>
      {config.imageUrl ? <Image resizeMode="contain" source={{ uri: config.imageUrl }} style={{ height: 200 * scale, marginBottom: 30 * scale, width: 460 * scale }} /> : null}
      <Kicker accent={accentFor(background, Boolean(config.backgroundImageUrl))} color={color} label={config.title} />
      {diff === 0 ? (
        <Text style={{ color, fontSize: 130 * scale, fontWeight: "800" }}>{config.finishedText || "Chegou o grande dia!"}</Text>
      ) : (
        <View style={[styles.row, { alignItems: "flex-end", gap: 56 * scale }]}>
          {parts.map(([value, label], index) => (
            <View key={label} style={[styles.row, { alignItems: "baseline", gap: 12 * scale }]}>
              <Text style={{ color, fontSize: (index === 0 ? 230 : 150) * scale, fontVariant: ["tabular-nums"], fontWeight: "800", includeFontPadding: false, letterSpacing: -4 * scale }}>
                {index === 0 ? String(value) : String(value).padStart(2, "0")}
              </Text>
              <Text style={{ color, fontSize: 40 * scale, fontWeight: "600", opacity: 0.8 }}>{label}</Text>
            </View>
          ))}
        </View>
      )}
    </Frame>
  );
}

export function HolidaysWidget({ item }: { item: TvItem }) {
  const config = (item.config ?? {}) as HolidaysConfig;
  const scale = useScale();
  const color = config.color ?? "#ffffff";
  const background = config.background ?? "#15803d";
  const holidays = item.data?.holidays ?? [];

  return (
    <Frame background={background} image={config.backgroundImageUrl}>
      <Kicker accent={accentFor(background, Boolean(config.backgroundImageUrl))} color={color} label={config.title || "Próximos feriados"} />
      <View style={{ width: "74%" }}>
        {holidays.map((holiday, index) => (
          <View key={holiday.date}>
            {index > 0 ? <Rule color={color} /> : null}
            <View style={[styles.row, { gap: 40 * scale, paddingVertical: 22 * scale }]}>
              <Text style={{ color, fontSize: 56 * scale, fontVariant: ["tabular-nums"], fontWeight: "800", width: 170 * scale }}>
                {holiday.date.slice(8, 10)}/{holiday.date.slice(5, 7)}
              </Text>
              <View style={{ flex: 1 }}>
                <Text numberOfLines={1} style={{ color, fontSize: 50 * scale, fontWeight: "700" }}>{holiday.name}</Text>
                <Text style={{ color, fontSize: 32 * scale, opacity: 0.75 }}>{holiday.weekday}</Text>
              </View>
              <Text style={{ color, fontSize: 40 * scale, fontWeight: "600", opacity: 0.9 }}>
                {holiday.daysUntil === 0 ? "hoje" : holiday.daysUntil === 1 ? "amanhã" : `daqui ${holiday.daysUntil} dias`}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </Frame>
  );
}

export function BirthdaysWidget({ item, timezone }: { item: TvItem; timezone: string }) {
  const config = (item.config ?? {}) as BirthdaysConfig;
  const scale = useScale();
  const color = config.color ?? "#ffffff";
  const background = config.background ?? "#c026d3";
  const today = getZonedNow(timezone);
  const month = Number(today.date.slice(5, 7));
  const day = Number(today.date.slice(8, 10));
  const people = (config.people ?? []).filter((person) => person.month === month).sort((left, right) => left.day - right.day);
  const columns = people.length > 6 ? 3 : people.length > 3 ? 2 : 1;

  return (
    <Frame background={background} image={config.backgroundImageUrl}>
      <Kicker accent={accentFor(background, Boolean(config.backgroundImageUrl))} color={color} label={config.title || `Aniversariantes de ${MONTHS[month - 1]}`} />
      <View style={[styles.wrap, { columnGap: 60 * scale, rowGap: 26 * scale, width: "90%" }]}>
        {people.slice(0, 18).map((person) => {
          const isToday = person.day === day;
          return (
            <View
              key={`${person.name}-${person.day}`}
              style={{ borderLeftColor: color, borderLeftWidth: (isToday ? 8 : 3) * scale, paddingLeft: 22 * scale, width: `${Math.floor(100 / columns) - 4}%` }}
            >
              <Text numberOfLines={1} style={{ color, fontSize: (isToday ? 54 : 44) * scale, fontWeight: "800" }}>{person.name}</Text>
              <Text numberOfLines={1} style={{ color, fontSize: 30 * scale, opacity: 0.8 }}>
                {isToday ? "Hoje! Parabéns" : `Dia ${person.day}`}
                {person.role ? ` · ${person.role}` : ""}
              </Text>
            </View>
          );
        })}
      </View>
    </Frame>
  );
}

export function QrCodeWidget({ item, portrait }: { item: TvItem; portrait: boolean }) {
  const config = (item.config ?? {}) as QrCodeConfig;
  const scale = useScale();
  const color = config.color ?? "#ffffff";
  const image = item.data?.qrImage;

  return (
    <Frame align="center" background={config.background ?? "#1e293b"} image={config.backgroundImageUrl}>
      <View style={[portrait ? styles.column : styles.row, { gap: 80 * scale }]}>
        <View style={{ backgroundColor: "#ffffff", padding: 26 * scale }}>
          {image ? <Image source={{ uri: image }} style={{ height: 520 * scale, width: 520 * scale }} /> : null}
        </View>
        <View style={{ flexShrink: 1, maxWidth: portrait ? "100%" : 900 * scale }}>
          <Text style={{ color, fontSize: 92 * scale, fontWeight: "800", lineHeight: 104 * scale }}>{config.title}</Text>
          {config.subtitle ? <Text style={{ color, fontSize: 50 * scale, marginTop: 24 * scale, opacity: 0.9 }}>{config.subtitle}</Text> : null}
          {config.kind === "wifi" ? (
            <Text style={{ color, fontSize: 40 * scale, marginTop: 24 * scale, opacity: 0.85 }}>
              Rede: {config.value}
              {config.wifiPassword ? `  ·  Senha: ${config.wifiPassword}` : ""}
            </Text>
          ) : null}
        </View>
      </View>
    </Frame>
  );
}

export function FootballWidget({ item, timezone }: { item: TvItem; timezone: string }) {
  const config = (item.config ?? {}) as FootballConfig;
  const scale = useScale();
  const color = config.color ?? "#ffffff";
  const background = config.background ?? "#14532d";
  const football = item.data?.football;
  const accent = accentFor(background, Boolean(config.backgroundImageUrl));

  if (config.view === "tabela") {
    const table = (football?.standings ?? []).slice(0, 20);
    const half = Math.ceil(table.length / 2);
    const columns = [table.slice(0, half), table.slice(half)];
    return (
      <Frame align="center" background={background} image={config.backgroundImageUrl}>
        <Kicker accent={accent} color={color} label={config.title || "Classificação"} />
        <View style={[styles.row, { alignItems: "flex-start", gap: 70 * scale, width: "100%" }]}>
          {columns.map((column, columnIndex) => (
            <View key={columnIndex} style={{ flex: 1 }}>
              <View style={[styles.row, { opacity: 0.7, paddingBottom: 8 * scale }]}>
                <Text style={{ color, flex: 1, fontSize: 26 * scale, fontWeight: "700" }}> </Text>
                {["P", "J", "V", "SG"].map((label) => (
                  <Text key={label} style={{ color, fontSize: 26 * scale, fontWeight: "700", textAlign: "right", width: 80 * scale }}>{label}</Text>
                ))}
              </View>
              {column.map((team) => (
                <View key={team.short || team.name} style={[styles.row, { borderTopColor: "rgba(255,255,255,0.18)", borderTopWidth: Math.max(1, 2 * scale), paddingVertical: 9 * scale }]}>
                  <Text style={{ color, fontSize: 34 * scale, fontVariant: ["tabular-nums"], fontWeight: "800", width: 62 * scale }}>{team.rank}</Text>
                  {team.logo ? <Image resizeMode="contain" source={{ uri: team.logo }} style={{ height: 42 * scale, marginRight: 16 * scale, width: 42 * scale }} /> : null}
                  <Text numberOfLines={1} style={{ color, flex: 1, fontSize: 34 * scale, fontWeight: "600" }}>{team.name}</Text>
                  <Text style={[styles.stat, { color, fontSize: 34 * scale, fontWeight: "800", width: 80 * scale }]}>{team.points}</Text>
                  <Text style={[styles.stat, { color, fontSize: 32 * scale, opacity: 0.8, width: 80 * scale }]}>{team.played}</Text>
                  <Text style={[styles.stat, { color, fontSize: 32 * scale, opacity: 0.8, width: 80 * scale }]}>{team.wins}</Text>
                  <Text style={[styles.stat, { color, fontSize: 32 * scale, opacity: 0.8, width: 80 * scale }]}>{team.goalDiff > 0 ? `+${team.goalDiff}` : team.goalDiff}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      </Frame>
    );
  }

  const matches = (football?.matches ?? []).slice(0, 8);
  return (
    <Frame align="center" background={background} image={config.backgroundImageUrl}>
      <Kicker accent={accent} color={color} label={config.title || "Jogos da rodada"} />
      <View style={{ width: "86%" }}>
        {matches.map((match, index) => (
          <View key={match.id}>
            {index > 0 ? <Rule color={color} /> : null}
            <MatchRow color={color} match={match} scale={scale} timezone={timezone} />
          </View>
        ))}
      </View>
    </Frame>
  );
}

function MatchRow({ match, color, scale, timezone }: { match: FootballMatch; color: string; scale: number; timezone: string }) {
  const live = match.state === "in";
  const logo = (uri: string | null) => (uri ? <Image resizeMode="contain" source={{ uri }} style={{ height: 50 * scale, width: 50 * scale }} /> : <View style={{ width: 50 * scale }} />);
  return (
    <View style={[styles.row, { gap: 22 * scale, paddingVertical: 12 * scale }]}>
      <Text numberOfLines={1} style={{ color, flex: 1, fontSize: 40 * scale, fontWeight: "600", textAlign: "right" }}>{match.home.name}</Text>
      {logo(match.home.logo)}
      <Text style={{ color, fontSize: 44 * scale, fontVariant: ["tabular-nums"], fontWeight: "800", textAlign: "center", width: 170 * scale }}>
        {match.state === "pre" ? "×" : `${match.home.score ?? 0} – ${match.away.score ?? 0}`}
      </Text>
      {logo(match.away.logo)}
      <Text numberOfLines={1} style={{ color, flex: 1, fontSize: 40 * scale, fontWeight: "600" }}>{match.away.name}</Text>
      <Text style={{ color: live ? "#fca5a5" : color, fontSize: 32 * scale, fontWeight: live ? "800" : "500", opacity: live ? 1 : 0.8, textAlign: "right", width: 230 * scale }}>
        {match.state === "pre" ? kickoff(match.startsAt, timezone) : live ? `Ao vivo ${match.clock ?? ""}`.trim() : (match.clock ?? "Encerrado")}
      </Text>
    </View>
  );
}

function kickoff(iso: string, timezone: string) {
  const start = new Date(iso);
  const zoned = getZonedNow(timezone, start);
  const today = getZonedNow(timezone).date;
  const hour = `${String(Math.floor(zoned.minutes / 60)).padStart(2, "0")}h${String(zoned.minutes % 60).padStart(2, "0")}`;
  if (zoned.date === today) return `hoje ${hour}`;
  return `${WEEKDAYS_SHORT[zoned.weekday] ?? ""} ${hour}`;
}

const styles = StyleSheet.create({
  column: {
    alignItems: "flex-start",
    flexDirection: "column"
  },
  row: {
    alignItems: "center",
    flexDirection: "row"
  },
  stat: {
    fontVariant: ["tabular-nums"],
    textAlign: "right"
  },
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap"
  }
});

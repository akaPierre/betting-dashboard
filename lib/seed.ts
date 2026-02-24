import * as store from "./store";

export function seedTestData() {
  store.setConfig({
    initialBankroll: 1000,
    unitSize: 0.01,
    currency: "R$",
  });

  store.createBet({
    sport: "football",
    league: "Premier League",
    event: "Arsenal vs Chelsea",
    market: "Arsenal Win",
    odds: 2.1,
    stake: 50,
    status: "won",
    settledAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  });

  store.createBet({
    sport: "basketball",
    league: "NBA",
    event: "Lakers vs Celtics",
    market: "Celtics -4.5",
    odds: 1.91,
    stake: 30,
    status: "lost",
    settledAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  });

  store.createBet({
    sport: "tennis",
    event: "Djokovic vs Alcaraz",
    market: "Alcaraz Win",
    odds: 2.45,
    stake: 20,
    status: "won",
    settledAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  });

  store.createBet({
    sport: "soccer",
    league: "Brasileirão",
    event: "Flamengo vs Palmeiras",
    market: "Over 2.5 Goals",
    odds: 1.85,
    stake: 40,
    status: "pending",
  });
}
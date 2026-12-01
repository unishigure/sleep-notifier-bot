import {
  startDinner,
  startLunch,
  startMorning,
  warnDinner,
  warnLunch,
  warnMorning,
} from "./mealNotify.js";

console.log("Start Bun.cron");

Bun.cron("0 4 * * *", () => startMorning());
Bun.cron("30 11 * * *", () => warnMorning());

Bun.cron("0 12 * * *", () => startLunch());
Bun.cron("30 17 * * *", () => warnLunch());

Bun.cron("0 18 * * *", () => startDinner());
Bun.cron("30 3 * * *", () => warnDinner());

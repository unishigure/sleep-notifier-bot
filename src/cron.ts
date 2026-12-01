import { schedule } from "node-cron";

import {
  startDinner,
  startLunch,
  startMorning,
  warnDinner,
  warnLunch,
  warnMorning,
} from "./mealNotify.js";
import newsNotify, { init } from "./newsNotify.js";

console.log("Start node-cron");
init().catch((error) =>
  console.error("Failed to initialize news feed:", error),
);

schedule("30 */5 * * * *", () =>
  newsNotify().catch((error) =>
    console.error("Failed to check news feed:", error),
  ),
);

schedule("0 0 4 * * *", () => startMorning());
schedule("0 30 11 * * *", () => warnMorning());

schedule("0 0 12 * * *", () => startLunch());
schedule("0 30 17 * * *", () => warnLunch());

schedule("0 0 18 * * *", () => startDinner());
schedule("0 30 3 * * *", () => warnDinner());

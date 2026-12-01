import {
  startDinner,
  startLunch,
  startMorning,
  warnDinner,
  warnLunch,
  warnMorning,
} from "./mealNotify.js";

function job(task: () => Promise<void>) {
  return () =>
    task().catch((error) =>
      console.error(`Failed to run ${task.name}:`, error),
    );
}

console.log("Start Bun.cron");

Bun.cron("0 4 * * *", job(startMorning));
Bun.cron("30 11 * * *", job(warnMorning));

Bun.cron("0 12 * * *", job(startLunch));
Bun.cron("30 17 * * *", job(warnLunch));

Bun.cron("0 18 * * *", job(startDinner));
Bun.cron("30 3 * * *", job(warnDinner));

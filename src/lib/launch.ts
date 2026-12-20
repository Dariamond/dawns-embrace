// Launch schedule. Until LAUNCH_AT the storefront is closed: the landing page
// shows a countdown and src/middleware.ts keeps non-admin visitors out of the
// shop. To change the date, edit LAUNCH_AT_ISO and LAUNCH_LABEL and redeploy.
// Setting a date in the past opens the store immediately.
//
// 14:00 (2:00 PM) WAT = West Africa Time (Africa/Lagos), UTC+1, no daylight saving.
export const LAUNCH_AT_ISO = "2026-12-20T14:00:00+01:00";
export const LAUNCH_AT_MS = Date.parse(LAUNCH_AT_ISO);
export const LAUNCH_LABEL = "20 December 2026 · 2:00 PM WAT";

/** True once the launch time has passed. Uses the server clock when called on the server. */
export function isLaunched(nowMs: number = Date.now()): boolean {
  return nowMs >= LAUNCH_AT_MS;
}

/** Splits a duration in milliseconds into whole days, hours, minutes and seconds. */
export function splitDuration(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

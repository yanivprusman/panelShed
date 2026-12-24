/**
 * What this browser remembers about the owner, beside the sign-in cookie itself.
 *
 * `device` marks a browser he once signed in on. It opens nothing (the server
 * decides on every quote); it only lets the card say "sign in again" when the
 * cookie is gone, instead of the quote button silently vanishing.
 * `shed` is the shed last on screen, so signing in at /owner returns to it.
 *
 * Storage can be blocked; then both are simply unknown.
 */
const DEVICE = "ps_owner_device";
const SHED = "ps_last_shed";

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* blocked storage: nothing to remember */
  }
}

export const isOwnerDevice = () => read(DEVICE) === "1";
export const setOwnerDevice = (on: boolean) => write(DEVICE, on ? "1" : null);

export const rememberShed = (url: string) => {
  const u = new URL(url, window.location.origin);
  write(SHED, u.pathname + u.search);
};
/** A path on this site, never another origin. */
export const lastShed = () => {
  const v = read(SHED);
  return v && /^\/(?![\/\\])/.test(v) ? v : "/";
};

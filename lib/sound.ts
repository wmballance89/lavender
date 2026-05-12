"use client";

import { Howl } from "howler";

type SoundName = "chime" | "unfurl" | "cast";

const STORAGE_KEY = "lavender-sound-enabled";

let enabled = false;
const cache = new Map<SoundName, Howl>();

// Tiny generated base64 WAV stubs (silent ~50ms tones) so the bundle doesn't
// require asset files we don't have. Real assets can be swapped in later.
const stubSrc =
  "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=";

const sources: Record<SoundName, string[]> = {
  chime: [stubSrc],
  unfurl: [stubSrc],
  cast: [stubSrc],
};

function get(name: SoundName): Howl {
  let h = cache.get(name);
  if (!h) {
    h = new Howl({ src: sources[name], volume: 0.4, html5: false });
    cache.set(name, h);
  }
  return h;
}

export function initSound() {
  if (typeof window === "undefined") return;
  enabled = window.localStorage.getItem(STORAGE_KEY) === "1";
}

export function setSoundEnabled(v: boolean) {
  enabled = v;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, v ? "1" : "0");
  }
}

export function isSoundEnabled() {
  return enabled;
}

export function play(name: SoundName) {
  if (!enabled) return;
  try {
    get(name).play();
  } catch {
    /* swallow — sound is optional */
  }
}

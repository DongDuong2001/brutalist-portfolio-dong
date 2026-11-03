// Shared motion tokens so every animation on the site moves with the same rhythm as the Reel.

/** "Expo out": fast start, long soft landing */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const

export const DURATION = {
  enter: 0.8,
  item: 0.6,
  // Exits run at ~65% of the enter time so dismissing feels responsive
  exit: 0.1,
} as const

/** Delay between items in a staggered list */
export const STAGGER = 0.04

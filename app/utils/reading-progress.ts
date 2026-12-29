/** What decides which of two records of one book is kept. */
export interface ProgressRank {
  /** How much of the book has been read, 0–100. */
  percent: number
  /** When that was (ms since epoch). */
  readAt: number
}

/**
 * True when `a` is kept over `b`. Reading only adds up: the record that got
 * further into the book wins, however old it is, so a device that has seen less
 * (a new one, the installed app, one that was signed out or offline) never takes
 * progress away. Between equals the most recent place wins, so someone who goes
 * back to an earlier chapter continues there. The server compares the same way.
 */
export function isFurther(a: ProgressRank, b: ProgressRank): boolean {
  return a.percent === b.percent ? a.readAt > b.readAt : a.percent > b.percent
}

// ---- When a chapter is finished ----
// Reading and listening both count, also half of each. What counts is having been
// through all of it, so opening the last page of a chapter does not finish it.

/** From here on a chapter is finished: people stop during the last words. */
const FINISHED_AT = 0.985
/** How far a look at the last words counts, until they were on screen for a while (restAtTheEnd). */
export const ALMOST_FINISHED = 0.98
/** Going on from a little further than where they were is still going on: a skipped line, or a few seconds. */
export const REACH_SLACK = 0.03

/** How far someone has been through a chapter (0–1) after also reading or hearing it from `from` to `to`. */
export function extendReach(reached: number, from: number, to: number, slack = REACH_SLACK): number {
  return from <= reached + slack ? Math.max(reached, Math.min(1, to)) : reached
}

export function isFinished(reached: number): boolean {
  return reached >= FINISHED_AT
}

/**
 * How far they had been through a chapter by the record of the whole book, which
 * says up to where they read it. Null when it does not tell, such as after they
 * jumped to a place.
 */
export function reachFromProgress(
  saved: { chapterSlug: string, position: number, percent: number } | undefined,
  chapter: { slug: string, bookStart: number, bookShare: number },
): number | null {
  if (saved?.chapterSlug !== chapter.slug) return null
  return saved.percent >= Math.round((chapter.bookStart + chapter.bookShare * saved.position) * 100) ? saved.position : null
}

/** A page that stays on screen this long (in milliseconds) counts as read, and not as leafed past. */
export const PAGE_REST_MS = 2000

/**
 * How long the last words of a chapter must stay on screen to count as read, in
 * milliseconds: about a third of the time it takes to read them. Nobody turns
 * the page after them, so only time tells reading from having a look.
 */
export function restAtTheEnd(words: number): number {
  return Math.min(20, Math.max(5, words / 200 * 60 * 0.3)) * 1000
}

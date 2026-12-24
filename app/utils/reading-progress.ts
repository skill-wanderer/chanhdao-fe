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

/**
 * Reading progress, finished chapters, bookmarks, highlights and notes for the
 * Thư viện reader.
 *
 * Everything is kept in localStorage first, so the reader works offline and
 * for guests. For signed-in readers (Keycloak) the data is also synced with
 * the chanhdao-be library API so it follows them across devices:
 * - changes are queued and sent shortly after they happen, or when the
 *   connection comes back. Nothing leaves the queue until the server has it;
 * - the server copy is pulled on load and then at most once a minute;
 * - progress only ever adds up: the furthest reading wins, on every device (see
 *   utils/reading-progress). For highlights, the most recent edit wins;
 * - a chapter is finished once they have been through all of it, by reading,
 *   listening or some of each, or when they mark it themselves;
 * - what a guest read on this device moves into their account when they
 *   sign in.
 *
 * Personal data only exists in the browser: render it after mount (inside
 * <ClientOnly> or behind `loaded`) to avoid hydration mismatches.
 */
import type { HighlightColor } from './useReaderHighlights'
import type { RemoteBookmark, RemoteHighlight, RemoteReadingProgress } from './useLibraryApi'
import { extendReach, isFinished, isFurther, reachFromProgress } from '~/utils/reading-progress'

export interface ReadingProgress {
  bookSlug: string
  chapterSlug: string
  chapterTitle?: string
  /** Place in the chapter's text, 0–1 (see utils/reader-text). */
  position: number
  /** How much of the book has been read, 0–100. Stays when they go back to an earlier place. */
  percent: number
  /** When this was read (ms since epoch). */
  readAt: number
}

export interface ReadingBookmark {
  id: string
  bookSlug: string
  chapterSlug: string
  chapterTitle?: string
  position: number
  excerpt?: string
  createdAt: number
}

/** A coloured passage, with an optional note. */
export interface ReadingHighlight {
  id: string
  bookSlug: string
  chapterSlug: string
  chapterTitle?: string
  position: number
  /** Offsets of the passage in the chapter's text. */
  start: number
  end: number
  /** The passage itself; also used to find it again if the chapter is edited. */
  text: string
  color: HighlightColor
  note?: string
  createdAt: number
  editedAt: number
}

/** Longest passage kept with a highlight. The server accepts a little more. */
export const HIGHLIGHT_TEXT_LIMIT = 4000
/** Longest note that can be typed. Joined highlights can add up to twice that. */
export const NOTE_LIMIT = 5000

/** A chapter, and which part of its book it is. */
export interface ChapterInBook {
  book: string
  slug: string
  bookStart: number
  bookShare: number
}

export type ReadingSyncStatus = 'local' | 'idle' | 'syncing' | 'synced' | 'offline' | 'error'

/** 2: progress only adds up. Before, the most recent place won, even if it was further back. */
const STORE_VERSION = 2

interface StoreData {
  version: number
  progress: Record<string, ReadingProgress>
  bookmarks: ReadingBookmark[]
  highlights: ReadingHighlight[]
  /** Slugs of the finished chapters, per book. */
  completed: Record<string, string[]>
  /** Per book: how far they have been through chapters that are not finished, 0–1. Stays on this device. */
  reached: Record<string, Record<string, number>>
  pendingProgress: string[]
  pendingProgressDeletes: string[]
  pendingBookmarks: string[]
  pendingBookmarkDeletes: string[]
  pendingHighlights: string[]
  pendingHighlightDeletes: string[]
  /** "book/chapter" */
  pendingCompleted: string[]
  pendingCompletedDeletes: string[]
}

const STORAGE_PREFIX = 'cd-library:'
const GUEST_OWNER = 'guest'
const SYNC_DELAY_MS = 2500
const PULL_INTERVAL_MS = 60_000

function emptyData(): StoreData {
  return {
    version: STORE_VERSION,
    progress: {},
    bookmarks: [],
    highlights: [],
    completed: {},
    reached: {},
    pendingProgress: [],
    pendingProgressDeletes: [],
    pendingBookmarks: [],
    pendingBookmarkDeletes: [],
    pendingHighlights: [],
    pendingHighlightDeletes: [],
    pendingCompleted: [],
    pendingCompletedDeletes: [],
  }
}

function readData(owner: string): StoreData {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + owner)
    if (!raw) return emptyData()
    const data: StoreData = { ...emptyData(), ...JSON.parse(raw) as Partial<StoreData> }
    if (data.version < STORE_VERSION) {
      data.version = STORE_VERSION
      // Another device may have set the account back. Send what this one knows
      // once more; the server keeps whichever is further.
      if (owner !== GUEST_OWNER) data.pendingProgress = Object.keys(data.progress)
    }
    return data
  }
  catch {
    return emptyData()
  }
}

function writeData(owner: string, data: StoreData): void {
  try {
    localStorage.setItem(STORAGE_PREFIX + owner, JSON.stringify(data))
  }
  catch {
    // Storage full or blocked (private mode): keep working in memory.
  }
}

function addUnique(list: string[], value: string): void {
  if (!list.includes(value)) list.push(value)
}

function removeValue(list: string[], value: string): void {
  const index = list.indexOf(value)
  if (index !== -1) list.splice(index, 1)
}

/** The entry at `key`, made first when there is none. With `??=` Vue would not see what is put in a new one. */
function entryOf<T>(entries: Record<string, T>, key: string, empty: T): T {
  if (entries[key] === undefined) entries[key] = empty
  return entries[key]!
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, Number.isFinite(value) ? value : 0))
}

function newId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  bytes[6] = (bytes[6]! & 0x0F) | 0x40
  bytes[8] = (bytes[8]! & 0x3F) | 0x80
  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
}

/** Six decimals keep the exact character in even the longest chapter. */
function rounded(position: number): number {
  return Math.round(clamp01(position) * 1_000_000) / 1_000_000
}

/**
 * Changes the server refused. They stay queued, and on this device, and are
 * tried again the next time the site is opened, so nothing is ever lost.
 */
const refused = new Set<string>()

/**
 * Sends one queued change. Returns false if the server refuses it for good, so
 * that it does not hold up the rest of the queue. Anything that may pass (no
 * connection, expired sign-in, server trouble, or the API not being deployed
 * yet, which answers 404) is thrown: the queue stops and is retried later.
 */
async function sendQueued(key: string, request: () => Promise<unknown>): Promise<boolean> {
  if (refused.has(key)) return false
  try {
    await request()
    return true
  }
  catch (error) {
    const status = (error as { response?: { status?: number } })?.response?.status
    if (status === undefined || status >= 500 || [401, 404, 408, 429].includes(status)) throw error
    refused.add(key)
    return false
  }
}

function fromRemoteProgress(remote: RemoteReadingProgress): ReadingProgress {
  return {
    bookSlug: remote.bookSlug,
    chapterSlug: remote.chapterSlug,
    ...(remote.chapterTitle ? { chapterTitle: remote.chapterTitle } : {}),
    position: clamp01(remote.position),
    percent: remote.percent,
    readAt: new Date(remote.readAt).getTime(),
  }
}

function fromRemoteBookmark(remote: RemoteBookmark): ReadingBookmark {
  return {
    id: remote.id,
    bookSlug: remote.bookSlug,
    chapterSlug: remote.chapterSlug,
    ...(remote.chapterTitle ? { chapterTitle: remote.chapterTitle } : {}),
    position: clamp01(remote.position),
    ...(remote.excerpt ? { excerpt: remote.excerpt } : {}),
    createdAt: new Date(remote.createdAt).getTime(),
  }
}

function fromRemoteHighlight(remote: RemoteHighlight): ReadingHighlight {
  return {
    id: remote.id,
    bookSlug: remote.bookSlug,
    chapterSlug: remote.chapterSlug,
    ...(remote.chapterTitle ? { chapterTitle: remote.chapterTitle } : {}),
    position: clamp01(remote.position),
    start: remote.startOffset,
    end: remote.endOffset,
    text: remote.text,
    color: remote.color,
    ...(remote.note ? { note: remote.note } : {}),
    createdAt: new Date(remote.createdAt).getTime(),
    editedAt: new Date(remote.editedAt).getTime(),
  }
}

// One store per browser tab, shared by every component. It is only filled on
// the client; on the server it stays empty.
const state = reactive({
  owner: '',
  data: emptyData(),
  status: 'local' as ReadingSyncStatus,
  lastSyncedAt: 0,
  /** What other devices did is known: the server copy was pulled since loading, or this is a guest. */
  settled: false,
})

let syncTimer: ReturnType<typeof setTimeout> | null = null
let syncInFlight: Promise<void> | null = null
let syncQueued = false
let lastPulledAt = 0
/** The book on screen, whose finished chapters are pulled, and when that was last done per book. */
let shownBook = ''
let completionsPulledAt: Record<string, number> = {}
let listenersReady = false

type ReadingStateApi = ReturnType<typeof createReadingState>
let clientInstance: ReadingStateApi | null = null

/**
 * One instance for the whole app, in a scope that is never disposed: the window
 * listeners and queued syncs outlive the page that first asked for it, and its
 * auth cookie refs must keep following sign-in changes.
 */
function createClientInstance(): ReadingStateApi {
  const nuxtApp = useNuxtApp()
  return effectScope(true).run(() => nuxtApp.runWithContext(() => createReadingState()) as ReadingStateApi)!
}

export function useReadingState(): ReadingStateApi {
  const instance = import.meta.client
    ? (clientInstance ??= createClientInstance())
    : createReadingState()

  if (getCurrentInstance()) onMounted(instance.ensureLoaded)
  return instance
}

function createReadingState() {
  const api = useLibraryApi()
  const { accountId, isRenewing, isAuthEnabled, loginUrl } = useKeycloak()

  /**
   * Whose reading to show: the signed-in reader's, or the guest's on this
   * device. Null while a sign-in whose account is not known yet is being
   * renewed: guessing "guest" would hand what they do next to the guest.
   */
  const owner = computed<string | null>(() => {
    if (!api.isConfigured) return GUEST_OWNER
    if (accountId.value) return `user:${accountId.value}`
    return isRenewing.value ? null : GUEST_OWNER
  })

  const isSignedIn = computed(() => state.owner.startsWith('user:'))

  function persist(): void {
    if (state.owner) writeData(state.owner, state.data)
  }

  /** Moves what a guest read on this device into the signed-in reader's data. */
  function adoptGuestData(): void {
    const guest = readData(GUEST_OWNER)
    const guestProgress = Object.values(guest.progress)
    const guestCompleted = Object.entries(guest.completed)
    if (!guestProgress.length && !guest.bookmarks.length && !guest.highlights.length && !guestCompleted.length) return

    for (const entry of guestProgress) {
      const mine = state.data.progress[entry.bookSlug]
      if (!mine || isFurther(entry, mine)) {
        state.data.progress[entry.bookSlug] = entry
        addUnique(state.data.pendingProgress, entry.bookSlug)
      }
    }
    for (const bookmark of guest.bookmarks) {
      if (!state.data.bookmarks.some(existing => existing.id === bookmark.id)) {
        state.data.bookmarks.push(bookmark)
        addUnique(state.data.pendingBookmarks, bookmark.id)
      }
    }
    for (const highlight of guest.highlights) {
      if (!state.data.highlights.some(existing => existing.id === highlight.id)) {
        state.data.highlights.push(highlight)
        addUnique(state.data.pendingHighlights, highlight.id)
      }
    }
    for (const [bookSlug, chapters] of guestCompleted) {
      for (const chapterSlug of chapters) {
        addUnique(entryOf(state.data.completed, bookSlug, []), chapterSlug)
        addUnique(state.data.pendingCompleted, `${bookSlug}/${chapterSlug}`)
      }
    }
    for (const [bookSlug, chapters] of Object.entries(guest.reached)) {
      const mine = entryOf(state.data.reached, bookSlug, {})
      for (const [chapterSlug, reached] of Object.entries(chapters)) mine[chapterSlug] = Math.max(mine[chapterSlug] ?? 0, reached)
    }

    persist()
    try {
      localStorage.removeItem(STORAGE_PREFIX + GUEST_OWNER)
    }
    catch {
      // ignore
    }
  }

  function setupListeners(): void {
    if (listenersReady) return
    listenersReady = true
    window.addEventListener('online', () => { void syncNow() })
    // Another tab changed something: take it over, so that this tab's next
    // save does not undo it. Same object, as a sync may be working on it.
    window.addEventListener('storage', (event) => {
      if (event.key === STORAGE_PREFIX + state.owner && event.newValue) Object.assign(state.data, readData(state.owner))
    })
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        if (syncTimer) {
          clearTimeout(syncTimer)
          syncTimer = null
          void syncNow()
        }
      }
      else if (Date.now() - lastPulledAt > PULL_INTERVAL_MS) {
        void syncNow()
      }
    })
  }

  let wanted = false

  /** Loads the data of whoever is reading (guest or signed-in reader). Client only. */
  function ensureLoaded(): void {
    if (!import.meta.client) return
    wanted = true
    const next = owner.value
    if (next === null || state.owner === next) return

    state.owner = next
    state.data = readData(next)
    lastPulledAt = 0
    completionsPulledAt = {}
    state.status = next === GUEST_OWNER ? 'local' : 'idle'
    state.settled = next === GUEST_OWNER
    setupListeners()

    if (next !== GUEST_OWNER) {
      adoptGuestData()
      void syncNow()
    }
  }

  // Signed in or out (here or in another tab), or Keycloak ended the session.
  if (import.meta.client) {
    watch(owner, () => {
      if (wanted) ensureLoaded()
    })
  }

  function scheduleSync(delay = SYNC_DELAY_MS): void {
    if (!isSignedIn.value) return
    if (syncTimer) clearTimeout(syncTimer)
    syncTimer = setTimeout(() => {
      syncTimer = null
      void syncNow()
    }, delay)
  }

  async function pushPending(data: StoreData): Promise<void> {
    // First, so that a book that was removed and then opened again starts over.
    for (const bookSlug of [...data.pendingProgressDeletes]) {
      if (await sendQueued(`progress:${bookSlug}`, () => api.deleteProgress(bookSlug))) removeValue(data.pendingProgressDeletes, bookSlug)
    }

    for (const bookSlug of [...data.pendingProgress]) {
      // Removed and opened again just now: the removal has to go first, next time.
      if (data.pendingProgressDeletes.includes(bookSlug)) continue
      const entry = data.progress[bookSlug]
      if (entry) {
        const sentReadAt = entry.readAt
        let stored: RemoteReadingProgress | undefined
        const sent = await sendQueued(`progress:${bookSlug}`, async () => {
          stored = await api.saveProgress(bookSlug, {
            chapterSlug: entry.chapterSlug,
            ...(entry.chapterTitle ? { chapterTitle: entry.chapterTitle } : {}),
            position: rounded(entry.position),
            percent: entry.percent,
            readAt: new Date(sentReadAt).toISOString(),
          })
        })
        // Keep it queued if it was refused, or if the reader moved on meanwhile.
        if (!sent || data.progress[bookSlug]?.readAt !== sentReadAt) continue
        // The account is further in the book: continue from there.
        const kept = stored && fromRemoteProgress(stored)
        if (kept && isFurther(kept, entry)) data.progress[bookSlug] = kept
      }
      removeValue(data.pendingProgress, bookSlug)
    }

    for (const id of [...data.pendingBookmarks]) {
      const bookmark = data.bookmarks.find(item => item.id === id)
      const sent = !bookmark || await sendQueued(id, () => api.saveBookmark(id, {
        bookSlug: bookmark.bookSlug,
        chapterSlug: bookmark.chapterSlug,
        ...(bookmark.chapterTitle ? { chapterTitle: bookmark.chapterTitle } : {}),
        position: rounded(bookmark.position),
        ...(bookmark.excerpt ? { excerpt: bookmark.excerpt } : {}),
        createdAt: new Date(bookmark.createdAt).toISOString(),
      }))
      if (sent) removeValue(data.pendingBookmarks, id)
    }

    for (const id of [...data.pendingBookmarkDeletes]) {
      if (await sendQueued(id, () => api.deleteBookmark(id))) removeValue(data.pendingBookmarkDeletes, id)
    }

    for (const id of [...data.pendingHighlights]) {
      const highlight = data.highlights.find(item => item.id === id)
      const sentEditedAt = highlight?.editedAt
      const sent = !highlight || await sendQueued(id, () => api.saveHighlight(id, {
        bookSlug: highlight.bookSlug,
        chapterSlug: highlight.chapterSlug,
        ...(highlight.chapterTitle ? { chapterTitle: highlight.chapterTitle } : {}),
        position: rounded(highlight.position),
        startOffset: highlight.start,
        endOffset: highlight.end,
        text: highlight.text,
        color: highlight.color,
        ...(highlight.note ? { note: highlight.note } : {}),
        createdAt: new Date(highlight.createdAt).toISOString(),
        editedAt: new Date(highlight.editedAt).toISOString(),
      }))
      const edited = data.highlights.find(item => item.id === id)?.editedAt
      // Keep it queued if the note or colour changed while this was being sent.
      if (sent && (edited === undefined || edited === sentEditedAt)) removeValue(data.pendingHighlights, id)
    }

    for (const id of [...data.pendingHighlightDeletes]) {
      if (await sendQueued(id, () => api.deleteHighlight(id))) removeValue(data.pendingHighlightDeletes, id)
    }

    for (const id of [...data.pendingCompletedDeletes]) {
      const [bookSlug = '', chapterSlug = ''] = id.split('/')
      if (await sendQueued(`completed:${id}`, () => api.deleteCompletion(bookSlug, chapterSlug))) removeValue(data.pendingCompletedDeletes, id)
    }
    for (const id of [...data.pendingCompleted]) {
      const [bookSlug = '', chapterSlug = ''] = id.split('/')
      if (await sendQueued(`completed:${id}`, () => api.saveCompletion(bookSlug, chapterSlug))) removeValue(data.pendingCompleted, id)
    }
  }

  /** The server's items, except that changes still queued here win. */
  function mergeItems<T extends { id: string }>(remote: T[], local: T[], pending: string[], deletes: string[]): T[] {
    return [
      ...remote.filter(item => !deletes.includes(item.id) && !pending.includes(item.id)),
      ...local.filter(item => pending.includes(item.id)),
    ]
  }

  async function pull(data: StoreData): Promise<void> {
    const [remoteProgress, remoteBookmarks, remoteHighlights] = await Promise.all([
      api.listProgress(),
      api.listBookmarks(),
      api.listHighlights(),
    ])

    const progress: Record<string, ReadingProgress> = {}
    for (const remote of remoteProgress) {
      if (!data.pendingProgressDeletes.includes(remote.bookSlug)) progress[remote.bookSlug] = fromRemoteProgress(remote)
    }
    for (const bookSlug of data.pendingProgress) {
      const local = data.progress[bookSlug]
      const remote = progress[bookSlug]
      if (local && (!remote || !isFurther(remote, local))) progress[bookSlug] = local
    }
    data.progress = progress
    data.bookmarks = mergeItems(remoteBookmarks.map(fromRemoteBookmark), data.bookmarks, data.pendingBookmarks, data.pendingBookmarkDeletes)
    data.highlights = mergeItems(remoteHighlights.map(fromRemoteHighlight), data.highlights, data.pendingHighlights, data.pendingHighlightDeletes)
  }

  /** Pulls which chapters of the book on screen are finished, at most once a minute. */
  async function pullCompletions(data: StoreData): Promise<void> {
    const bookSlug = shownBook
    if (!bookSlug || Date.now() - (completionsPulledAt[bookSlug] ?? 0) < PULL_INTERVAL_MS) return
    const { completedLessons } = await api.listCompletions(bookSlug)
    completionsPulledAt[bookSlug] = Date.now()
    const id = (chapterSlug: string) => `${bookSlug}/${chapterSlug}`
    data.completed[bookSlug] = [...new Set([
      ...completedLessons.map(lesson => lesson.lessonSlug).filter(chapterSlug => !data.pendingCompletedDeletes.includes(id(chapterSlug))),
      ...(data.completed[bookSlug] ?? []).filter(chapterSlug => data.pendingCompleted.includes(id(chapterSlug))),
    ])]
  }

  /** Sends queued changes and, at most once a minute, pulls the server copy. */
  async function syncNow(): Promise<void> {
    ensureLoaded()
    if (!isSignedIn.value || !api.isConfigured) return
    if (!navigator.onLine) {
      state.status = 'offline'
      return
    }
    if (syncInFlight) {
      syncQueued = true
      return syncInFlight
    }

    const owner = state.owner
    const data = state.data
    state.status = 'syncing'

    syncInFlight = (async () => {
      try {
        await pushPending(data)
        if (Date.now() - lastPulledAt > PULL_INTERVAL_MS) {
          await pull(data)
          lastPulledAt = Date.now()
        }
        await pullCompletions(data)
        if (state.owner === owner) {
          state.status = 'synced'
          state.lastSyncedAt = Date.now()
          state.settled = true
        }
      }
      catch {
        if (state.owner === owner) state.status = navigator.onLine ? 'error' : 'offline'
      }
      finally {
        writeData(owner, data)
        syncInFlight = null
        if (syncQueued) {
          syncQueued = false
          scheduleSync(SYNC_DELAY_MS)
        }
      }
    })()

    return syncInFlight
  }

  /**
   * Saves the reader's place. `percent` is how much of the book they have read
   * by now: it can raise what is saved, never lower it. Leave it out for a place
   * they went to without reading up to it.
   */
  function recordProgress(entry: Omit<ReadingProgress, 'readAt' | 'percent'> & { percent?: number }): void {
    ensureLoaded()
    if (!state.owner) return
    const position = clamp01(entry.position)
    const current = state.data.progress[entry.bookSlug]
    const percent = Math.max(current?.percent ?? 0, entry.percent ?? 0)
    if (current && current.chapterSlug === entry.chapterSlug && Math.abs(current.position - position) < 0.000_001 && current.percent === percent) {
      return
    }

    state.data.progress[entry.bookSlug] = { ...entry, position, percent, readAt: Date.now() }
    if (isSignedIn.value) addUnique(state.data.pendingProgress, entry.bookSlug)
    persist()
    scheduleSync()
  }

  function removeProgress(bookSlug: string): void {
    ensureLoaded()
    delete state.data.progress[bookSlug]
    delete state.data.reached[bookSlug]
    removeValue(state.data.pendingProgress, bookSlug)
    if (isSignedIn.value) addUnique(state.data.pendingProgressDeletes, bookSlug)
    persist()
    scheduleSync(0)
  }

  // ---- Finished chapters ----

  /** A page shows this book: have its finished chapters from the reader's other devices too. */
  function loadCompletions(bookSlug: string): void {
    shownBook = bookSlug
    ensureLoaded()
    if (Date.now() - (completionsPulledAt[bookSlug] ?? 0) > PULL_INTERVAL_MS) scheduleSync(0)
  }

  function completedChapters(bookSlug: string): string[] {
    return state.data.completed[bookSlug] ?? []
  }

  function isCompleted(bookSlug: string, chapterSlug: string): boolean {
    return completedChapters(bookSlug).includes(chapterSlug)
  }

  /** Marks a chapter as finished, or not. `saved`: the server knows already. */
  function setCompleted(bookSlug: string, chapterSlug: string, completed: boolean, { saved = false } = {}): void {
    ensureLoaded()
    if (!state.owner) return
    const id = `${bookSlug}/${chapterSlug}`
    const { data } = state
    if (completed) {
      addUnique(entryOf(data.completed, bookSlug, []), chapterSlug)
      if (data.reached[bookSlug]) delete data.reached[bookSlug][chapterSlug]
    }
    else {
      removeValue(entryOf(data.completed, bookSlug, []), chapterSlug)
      // To finish it again they go through it again.
      entryOf(data.reached, bookSlug, {})[chapterSlug] = 0
    }
    removeValue(data.pendingCompleted, id)
    removeValue(data.pendingCompletedDeletes, id)
    if (isSignedIn.value && !saved) addUnique(completed ? data.pendingCompleted : data.pendingCompletedDeletes, id)
    persist()
    scheduleSync(0)
  }

  /** They go on in a chapter they started before, on another device or before finished chapters were kept. */
  function resumeChapter(chapter: ChapterInBook): void {
    ensureLoaded()
    const { reached, progress } = state.data
    if (!state.owner || reached[chapter.book]?.[chapter.slug] !== undefined) return
    const before = reachFromProgress(progress[chapter.book], chapter)
    if (before) entryOf(reached, chapter.book, {})[chapter.slug] = before
  }

  /**
   * They read or listened to a chapter from `from` to `to` (0–1 of its text).
   * Finishes the chapter once that adds up to all of it. `slack` is how much
   * they can have passed over since the last time.
   */
  function readThrough(bookSlug: string, chapterSlug: string, from: number, to: number, slack?: number): void {
    ensureLoaded()
    if (!state.owner || isCompleted(bookSlug, chapterSlug)) return
    const before = state.data.reached[bookSlug]?.[chapterSlug] ?? 0
    const reached = extendReach(before, from, to, slack)
    if (reached === before) return
    if (isFinished(reached)) {
      setCompleted(bookSlug, chapterSlug, true)
      return
    }
    entryOf(state.data.reached, bookSlug, {})[chapterSlug] = rounded(reached)
    persist()
  }

  function addBookmark(input: Omit<ReadingBookmark, 'id' | 'createdAt'>): ReadingBookmark {
    ensureLoaded()
    const bookmark: ReadingBookmark = { ...input, position: clamp01(input.position), id: newId(), createdAt: Date.now() }
    state.data.bookmarks.push(bookmark)
    if (isSignedIn.value) addUnique(state.data.pendingBookmarks, bookmark.id)
    persist()
    scheduleSync(0)
    return bookmark
  }

  function removeBookmark(id: string): void {
    ensureLoaded()
    state.data.bookmarks = state.data.bookmarks.filter(bookmark => bookmark.id !== id)
    const wasPending = state.data.pendingBookmarks.includes(id)
    removeValue(state.data.pendingBookmarks, id)
    // A bookmark that never reached the server has nothing to delete there.
    if (isSignedIn.value && !wasPending) addUnique(state.data.pendingBookmarkDeletes, id)
    persist()
    scheduleSync(0)
  }

  function addHighlight(input: Omit<ReadingHighlight, 'id' | 'createdAt' | 'editedAt'>): ReadingHighlight {
    ensureLoaded()
    const now = Date.now()
    const highlight: ReadingHighlight = {
      ...input,
      text: input.text.slice(0, HIGHLIGHT_TEXT_LIMIT),
      ...(input.note ? { note: input.note.slice(0, NOTE_LIMIT * 2) } : {}),
      id: newId(),
      createdAt: now,
      editedAt: now,
    }
    state.data.highlights.push(highlight)
    if (isSignedIn.value) addUnique(state.data.pendingHighlights, highlight.id)
    persist()
    scheduleSync(0)
    return highlight
  }

  function updateHighlight(id: string, changes: Partial<Pick<ReadingHighlight, 'color' | 'note'>>): void {
    ensureLoaded()
    const highlight = state.data.highlights.find(item => item.id === id)
    if (!highlight) return
    if (changes.color) highlight.color = changes.color
    if (changes.note !== undefined) {
      const note = changes.note.trim().slice(0, NOTE_LIMIT * 2)
      if (note) highlight.note = note
      else delete highlight.note
    }
    highlight.editedAt = Date.now()
    if (isSignedIn.value) addUnique(state.data.pendingHighlights, id)
    persist()
    scheduleSync(0)
  }

  function removeHighlight(id: string): void {
    ensureLoaded()
    state.data.highlights = state.data.highlights.filter(item => item.id !== id)
    removeValue(state.data.pendingHighlights, id)
    // It may have reached the server before an edit put it back in the queue.
    if (isSignedIn.value) addUnique(state.data.pendingHighlightDeletes, id)
    persist()
    scheduleSync(0)
  }

  function progressFor(bookSlug: string): ReadingProgress | undefined {
    return state.data.progress[bookSlug]
  }

  function bookmarksFor(bookSlug: string): ReadingBookmark[] {
    return state.data.bookmarks
      .filter(bookmark => bookmark.bookSlug === bookSlug)
      .sort((a, b) => b.createdAt - a.createdAt)
  }

  function highlightsFor(bookSlug: string): ReadingHighlight[] {
    return state.data.highlights.filter(highlight => highlight.bookSlug === bookSlug)
  }

  const recentProgress = computed(() =>
    Object.values(state.data.progress).sort((a, b) => b.readAt - a.readAt),
  )

  const recentBookmarks = computed(() =>
    [...state.data.bookmarks].sort((a, b) => b.createdAt - a.createdAt),
  )

  const loaded = computed(() => state.owner !== '')

  return {
    loaded,
    settled: computed(() => state.settled),
    isSignedIn,
    isAuthEnabled,
    canSync: api.isAvailable,
    status: computed(() => state.status),
    lastSyncedAt: computed(() => state.lastSyncedAt),
    loginUrl,
    ensureLoaded,
    syncNow,
    progressFor,
    recentProgress,
    recordProgress,
    removeProgress,
    loadCompletions,
    completedChapters,
    isCompleted,
    setCompleted,
    resumeChapter,
    readThrough,
    bookmarksFor,
    recentBookmarks,
    addBookmark,
    removeBookmark,
    highlightsFor,
    addHighlight,
    updateHighlight,
    removeHighlight,
  }
}

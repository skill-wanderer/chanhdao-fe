/**
 * Listening to a book: the one player of the site.
 *
 * The sound is not part of any page, so it goes on while the reader turns pages,
 * looks something up or visits the rest of the site. It knows which words are
 * being read (utils/narration), so the reader can follow along, and a chapter
 * listened to counts like one that was read (useReadingState).
 *
 * Made to keep going. A connection that drops is tried again, then waited for.
 * The next chapter is fetched ahead, so it also starts while the phone is
 * locked. Without the times of the sentences, the sound still plays.
 *
 * Browsers only allow sound that starts in the click itself, so start() and
 * resume() never wait for anything before they play.
 */
import type { LibraryChapter, LibraryNarration } from '~/types/library'
import type { NarrationPiece, NarrationTimeline } from '~/utils/narration'
import { libraryChapterDataUrl, libraryNarrationPath, libraryThumbUrl } from '~/types/library'
import { alignNarration, offsetAtTime, parseNarrationTimes, sentenceAtTime, timeAtOffset } from '~/utils/narration'
import { createTextMap } from '~/utils/reader-text'
import { REACH_SLACK } from '~/utils/reading-progress'

/** A chapter to listen to. */
export interface NarrationTrack {
  book: string
  bookTitle: string
  chapter: string
  title: string
  narration: LibraryNarration
}

/**
 * offline: goes on by itself once there is a connection again.
 * failed: tried several times; the reader has to try again.
 * ended: the last chapter is over, or they asked to stop after this one.
 */
export type NarrationStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'offline' | 'failed' | 'ended'

export const NARRATION_SPEEDS = [0.75, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2]
/** Minutes until it stops by itself, or the end of the chapter. */
export const NARRATION_SLEEP = [
  { value: 'off', label: 'Không hẹn giờ' },
  { value: '15', label: '15 phút' },
  { value: '30', label: '30 phút' },
  { value: '45', label: '45 phút' },
  { value: '60', label: '1 giờ' },
  { value: 'chapter', label: 'Hết chương này' },
] as const
export type NarrationSleep = typeof NARRATION_SLEEP[number]['value']

/** Height of the player's bar in pixels. Matches Player.vue. */
export const PLAYER_HEIGHT = 60

const SPEED_KEY = 'cd-listening-speed'
const SAVE_EVERY_MS = 30_000
/** Waits before each new try after the sound failed. */
const RETRY_AFTER_MS = [1000, 3000, 8000]
const STUCK_AFTER_MS = 20_000
/** How long to look for the place to start from, before starting at about that place. */
const FIND_PLACE_MS = 4000
/** A file is asked for again after this long: a connection that changes can leave a request hanging. */
const FILE_LIMIT_MS = 20_000
/** Moving less than this is still the same place in the chapter. */
const SMALL_MOVE = 60

export function narrationTrack(chapter: LibraryChapter): NarrationTrack | null {
  if (!chapter.narration) return null
  return { book: chapter.book, bookTitle: chapter.bookTitle, chapter: chapter.slug, title: chapter.title, narration: chapter.narration }
}

/** The text of a chapter as the reader has it, with what the voice leaves out. */
function piecesOf(html: string): NarrationPiece[] {
  // In a document of its own, where nothing is shown and no picture is loaded.
  const root = document.implementation.createHTMLDocument('').createElement('div')
  root.innerHTML = html
  return createTextMap(root).nodes.map(node => ({
    text: node.data,
    skip: Boolean(node.parentElement?.closest('sup, script, style, svg, noscript')),
  }))
}

/** Loads a file that listening can do without for a while. Null when it keeps failing, or is no longer needed. */
async function loadPatiently<T>(url: string, needed: () => boolean): Promise<T | null> {
  for (const wait of [0, 1000, 4000, 15_000]) {
    if (wait) await new Promise(resolve => setTimeout(resolve, wait))
    if (!needed()) return null
    const giveUp = new AbortController()
    const limit = setTimeout(() => giveUp.abort(), FILE_LIMIT_MS)
    try {
      return await ($fetch<unknown>(url, { signal: giveUp.signal, retry: false }) as Promise<T>)
    }
    catch {
      // Try again.
    }
    finally {
      clearTimeout(limit)
    }
  }
  return null
}

function loadChapter(book: string, slug: string, needed: () => boolean): Promise<LibraryChapter | null> {
  return loadPatiently<LibraryChapter>(libraryChapterDataUrl(book, slug), needed)
}

type NarrationApi = ReturnType<typeof createNarration>
let clientInstance: NarrationApi | null = null

/** One player for the whole app: it must outlive the page that started it. */
export function useNarration(): NarrationApi {
  if (import.meta.server) return createNarration()
  const nuxtApp = useNuxtApp()
  clientInstance ??= effectScope(true).run(() => nuxtApp.runWithContext(() => createNarration()) as NarrationApi)!
  return clientInstance
}

function createNarration() {
  const audioBaseUrl = ((useRuntimeConfig().public.audioBaseUrl as string) || '').replace(/\/+$/, '')
  const reading = useReadingState()
  /** Shows the player on pages without a reader (layouts/default.vue), which load none of this before. */
  const shown = useState('library-listening', () => false)

  const track = shallowRef<NarrationTrack | null>(null)
  const status = ref<NarrationStatus>('idle')
  /** Seconds. */
  const time = ref(0)
  const duration = ref(0)
  const speed = ref(1)
  const sleep = ref<NarrationSleep>('off')
  /** The chapter being read aloud, and where its sentences are. Null until loaded. */
  const chapter = shallowRef<LibraryChapter | null>(null)
  const timeline = shallowRef<NarrationTimeline | null>(null)

  /** It plays, or will as soon as it can. */
  const playing = computed(() => status.value === 'playing' || status.value === 'loading' || status.value === 'offline')
  /** Place in the chapter's text, 0–1. */
  const position = computed(() => placeAt(time.value))
  /** The word being read, and its sentence, as offsets in the chapter's text. Null when that is not known. */
  const place = computed(() => {
    const lines = timeline.value
    const sentence = lines?.sentences[sentenceAtTime(lines, time.value)]
    if (!lines || !sentence) return null
    return { offset: offsetAtTime(lines, time.value), sentence: { start: sentence.from, end: sentence.to } }
  })

  let sound: HTMLAudioElement | null = null
  /** Counts the chapters started, so that what loads too late for one is not taken for the next. */
  let started = 0
  /** They want to hear it. */
  let wanted = false
  let tries = 0
  let retryTimer: ReturnType<typeof setTimeout> | undefined
  /** Place in the text (0–1) to start from, until it is known when that is read. */
  let looking: number | null = null
  /** Seconds to move to once the browser knows the recording. */
  let moveOnceLoaded: number | null = null
  let lastSeen = 0
  let movedAt = 0
  let savedAt = 0
  /** Heard without a gap since here, in seconds. */
  let heardFrom = 0
  /** They came straight to that place. */
  let jumped = false
  let sleepAt = 0
  /** The chapter whose files are being loaded, by its number in `started`. */
  let preparing = 0
  let textLoading: Promise<LibraryChapter | null> = Promise.resolve(null)
  let upNext: LibraryChapter | null = null
  /** This chapter is over, or they left it, and the one to go on with is not here yet. */
  let opening: { side: 'next' | 'prev' } | null = null
  let tabs: BroadcastChannel | null = null

  // ---- Keeping what was heard ----

  function placeAt(seconds: number): number {
    const lines = timeline.value
    if (lines?.length) return Math.min(1, offsetAtTime(lines, seconds) / lines.length)
    return duration.value ? Math.min(1, seconds / duration.value) : 0
  }

  function save(atTheEnd = false) {
    const now = track.value
    // Before the place to start from is found, nothing was heard.
    if (!now || looking !== null) return
    savedAt = performance.now()
    const heard = time.value - heardFrom
    const to = atTheEnd ? 1 : placeAt(time.value)
    if (heard > 0 || atTheEnd) {
      // Moving fifteen seconds does not leave a gap.
      const slack = Math.max(REACH_SLACK, duration.value ? 16 / duration.value : 0)
      reading.readThrough(now.book, now.chapter, placeAt(heardFrom), to, slack)
    }
    const info = chapter.value
    const percent = info ? Math.min(100, Math.round((info.bookStart + info.bookShare * to) * 100)) : 0
    const arrived = !jumped || heard > 15 || atTheEnd
    // Looking something up further back does not lose the place.
    if (!arrived && (reading.progressFor(now.book)?.percent ?? 0) > percent) return
    reading.recordProgress({
      bookSlug: now.book,
      chapterSlug: now.chapter,
      chapterTitle: now.title,
      position: to,
      ...(arrived && info ? { percent } : {}),
    })
  }

  // ---- The sound ----

  function load(at: number) {
    const now = track.value
    if (!sound || !now) return
    moveOnceLoaded = at > 0 ? at : null
    sound.src = audioBaseUrl + libraryNarrationPath(now.book, now.chapter, now.narration, 'mp3')
    // A new recording starts at the default speed.
    sound.defaultPlaybackRate = speed.value
    sound.playbackRate = speed.value
  }

  function play() {
    if (!sound) return
    status.value = 'loading'
    movedAt = performance.now()
    sound.play().catch((error: unknown) => {
      // The browser wants a click first. Anything else is reported by the
      // element itself, or happened because another chapter was started.
      if ((error as DOMException | undefined)?.name !== 'NotAllowedError' || !wanted) return
      wanted = false
      status.value = 'paused'
    })
  }

  /** The sound broke off: tries again, or waits for the connection. */
  function recover() {
    if (!track.value || !wanted) return
    clearTimeout(retryTimer)
    if (!navigator.onLine) {
      status.value = 'offline'
      return
    }
    const wait = RETRY_AFTER_MS[tries++]
    if (wait === undefined) {
      wanted = false
      status.value = 'failed'
      save()
      return
    }
    status.value = 'loading'
    movedAt = performance.now()
    retryTimer = setTimeout(tryAgain, wait)
  }

  function tryAgain() {
    if (!track.value || !wanted) return
    load(time.value)
    play()
  }

  function moveTo(at: number) {
    time.value = at
    movedAt = performance.now()
    if (sound && sound.readyState >= 1 && !sound.error) sound.currentTime = at
    else moveOnceLoaded = at
  }

  function player(): HTMLAudioElement {
    if (sound) return sound
    const element = sound = new Audio()
    element.preload = 'auto'

    element.addEventListener('loadedmetadata', () => {
      if (Number.isFinite(element.duration) && element.duration > 0) duration.value = element.duration
      if (moveOnceLoaded === null) return
      element.currentTime = Math.min(moveOnceLoaded, Math.max(0, duration.value - 0.5))
      moveOnceLoaded = null
    })
    element.addEventListener('seeked', () => {
      if (looking === null) element.muted = false
    })
    element.addEventListener('playing', () => {
      clearTimeout(retryTimer)
      movedAt = performance.now()
      if (wanted) status.value = 'playing'
      tellPosition()
    })
    element.addEventListener('waiting', () => {
      if (wanted && status.value === 'playing') status.value = 'loading'
    })
    element.addEventListener('timeupdate', onTime)
    element.addEventListener('ended', onEnded)
    element.addEventListener('error', () => {
      if (element.getAttribute('src')) recover()
    })
    element.addEventListener('pause', () => {
      // Not by us: headphones were unplugged, a call came in, or the system's own pause button.
      if (wanted && element.paused && !element.ended && !element.error && moveOnceLoaded === null) pause()
    })

    setInterval(() => {
      if (!wanted) return
      if (status.value === 'offline' && navigator.onLine) {
        goOnAgain()
        return
      }
      if (status.value === 'offline') return
      if (sound && !sound.paused && sound.currentTime !== lastSeen) {
        lastSeen = sound.currentTime
        movedAt = performance.now()
        return
      }
      if (performance.now() - movedAt > STUCK_AFTER_MS) recover()
    }, 5000)
    window.addEventListener('online', () => {
      goOnAgain()
      void prepare()
    })
    window.addEventListener('pagehide', () => { save() })
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') save()
    })

    // Only one tab reads aloud.
    if (typeof BroadcastChannel === 'function') {
      tabs = new BroadcastChannel('cd-library-listening')
      tabs.addEventListener('message', () => {
        if (wanted) pause()
      })
    }
    setUpSystemControls()
    return element
  }

  function goOnAgain() {
    if (status.value !== 'offline' || !wanted) return
    tries = 0
    if (opening) void openNeighbour(opening.side)
    else tryAgain()
  }

  function onTime() {
    if (!sound || !track.value) return
    const at = sound.currentTime
    if (at !== lastSeen) movedAt = performance.now()
    lastSeen = at
    // On the way to the right place.
    if (looking !== null || moveOnceLoaded !== null || sound.seeking) return
    sound.muted = false
    const goesOn = at > time.value
    time.value = at
    if (!wanted) return
    if (goesOn && !sound.paused) {
      clearTimeout(retryTimer)
      status.value = 'playing'
      tries = 0
    }
    if (performance.now() - savedAt > SAVE_EVERY_MS) save()
    if (sleepAt && Date.now() >= sleepAt) pause()
  }

  function onEnded() {
    if (!track.value || looking !== null) return
    time.value = duration.value
    save(true)
    if (sleep.value === 'chapter') finish()
    else void openNeighbour('next')
  }

  function finish() {
    wanted = false
    opening = null
    status.value = 'ended'
    setSleep('off')
  }

  // ---- Which chapter ----

  function begin(next: NarrationTrack, from: number, text?: LibraryChapter) {
    const element = player()
    started++
    wanted = true
    tries = 0
    opening = null
    clearTimeout(retryTimer)
    track.value = next
    chapter.value = text?.book === next.book && text.slug === next.chapter ? text : null
    timeline.value = null
    upNext = null
    duration.value = next.narration.seconds
    // When a word in the middle is read is known once the sentences are loaded.
    // The sound has to start in the click, so until then it is not heard.
    looking = from > 0 ? from : null
    element.muted = looking !== null
    time.value = heardFrom = from * next.narration.seconds
    jumped = from > 0
    lastSeen = 0
    savedAt = performance.now()
    shown.value = true
    load(time.value)
    play()
    tabs?.postMessage('playing')
    tellTitle(next)
    void prepare()
  }

  /**
   * Loads the text and its times, finds the place to start from, and fetches the
   * next chapter ahead. Again later, for what could not be loaded.
   */
  async function prepare() {
    const now = track.value
    const run = started
    if (!now || preparing === run) return
    if (chapter.value && timeline.value && (upNext || !chapter.value.next)) return
    preparing = run
    const needed = () => run === started
    const givingUp = setTimeout(() => {
      if (run === started) startHere()
    }, FIND_PLACE_MS)
    const timesUrl = audioBaseUrl + libraryNarrationPath(now.book, now.chapter, now.narration, 'json')
    const timesLoading = timeline.value ? null : loadPatiently<unknown>(timesUrl, needed)
    textLoading = chapter.value ? Promise.resolve(chapter.value) : loadChapter(now.book, now.chapter, needed)

    const text = await textLoading
    if (run !== started) return
    if (text) {
      chapter.value = text
      reading.resumeChapter(text)
      if (text.next && !upNext) {
        void loadChapter(now.book, text.next.slug, needed).then((next) => {
          if (run !== started || !next) return
          upNext = next
          // This chapter is over already.
          if (wanted && opening?.side === 'next') void openNeighbour('next')
        })
      }
    }

    const times = timesLoading && parseNarrationTimes(await timesLoading)
    if (run !== started) return
    preparing = 0
    if (text && times) timeline.value = alignNarration(times, piecesOf(text.html))
    clearTimeout(givingUp)
    startHere()
  }

  /** The place to start from is found, or as good as it gets: now it can be heard. */
  function startHere() {
    if (looking === null || !track.value) return
    const lines = timeline.value
    const at = lines ? timeAtOffset(lines, Math.round(looking * lines.length)) : time.value
    looking = null
    heardFrom = at
    moveTo(at)
    // It was so near the end that the recording is over by now.
    if (wanted && sound?.paused) play()
    tellPosition()
  }

  /** Goes on with the chapter after this one, or the one before. */
  async function openNeighbour(side: 'next' | 'prev') {
    const now = track.value
    if (!now) return
    const run = started
    /** This chapter is not over: it is heard until the other one is here. */
    const during = Boolean(sound && !sound.paused && !sound.ended)
    const link = chapter.value?.[side]
    // Fetched ahead: nothing to wait for, which a locked phone would not allow.
    let text = link && upNext?.slug === link.slug ? upNext : null
    if (!text) {
      const mine = { side }
      if (!during) {
        opening = mine
        wanted = true
        status.value = navigator.onLine ? 'loading' : 'offline'
        movedAt = Number.POSITIVE_INFINITY
      }
      const needed = () => run === started && (during || (wanted && opening === mine))
      const info = chapter.value ?? await textLoading ?? await loadChapter(now.book, now.chapter, needed)
      const slug = info?.[side]?.slug
      text = slug ? await loadChapter(now.book, slug, needed) : null
      // They did something else meanwhile.
      if (!needed()) return
      if (info) chapter.value = info
      if (info && !slug) {
        if (!during) finish()
        return
      }
    }
    const other = text && narrationTrack(text)
    if (text && other) begin(other, 0, text)
    else if (during) return
    else if (text) finish()
    else if (!navigator.onLine) status.value = 'offline'
    else {
      wanted = false
      status.value = 'failed'
    }
  }

  // ---- What the buttons do ----

  /** Reads a chapter aloud from a place in its text (0–1). `text` saves loading it. Call it in the click. */
  function start(next: NarrationTrack, from = 0, text?: LibraryChapter) {
    save()
    begin(next, Math.min(1, Math.max(0, from)), text)
  }

  function pause() {
    wanted = false
    clearTimeout(retryTimer)
    sound?.pause()
    if (sleepAt && Date.now() >= sleepAt) setSleep('off')
    if (!track.value || status.value === 'ended') return
    status.value = 'paused'
    save()
  }

  /** Goes on where it was. After the last chapter, that one again. */
  function resume() {
    if (!track.value || !sound || (wanted && status.value === 'playing')) return
    if (sleepAt && Date.now() >= sleepAt) setSleep('off')
    const over = status.value === 'ended'
    if (opening || (over && chapter.value?.next)) {
      void openNeighbour(opening?.side ?? 'next')
      return
    }
    void prepare()
    wanted = true
    tries = 0
    if (over) {
      heardFrom = 0
      moveTo(0)
    }
    if (sound.error || status.value === 'failed' || status.value === 'offline') load(time.value)
    play()
    tabs?.postMessage('playing')
  }

  function toggle() {
    if (playing.value) pause()
    else resume()
  }

  function seek(to: number) {
    if (!track.value) return
    const at = Math.min(Math.max(0, to), Math.max(0, duration.value - 1))
    save()
    jumped = Math.abs(at - time.value) > SMALL_MOVE
    looking = null
    heardFrom = at
    if (status.value === 'ended') status.value = 'paused'
    moveTo(at)
    // Back into the chapter that was over.
    if (opening && wanted) play()
    opening = null
    tellPosition()
  }

  function skip(seconds: number) {
    seek(time.value + seconds)
  }

  /** The chapter before; first back to the start of this one. */
  function previous() {
    if (time.value > 5 || !chapter.value?.prev) seek(0)
    else {
      save()
      void openNeighbour('prev')
    }
  }

  function next() {
    save()
    void openNeighbour('next')
  }

  function setSpeed(value: number) {
    speed.value = NARRATION_SPEEDS.includes(value) ? value : 1
    if (sound) {
      sound.defaultPlaybackRate = speed.value
      sound.playbackRate = speed.value
    }
    try {
      localStorage.setItem(SPEED_KEY, String(speed.value))
    }
    catch {
      // Storage blocked: it is kept for this visit.
    }
    tellPosition()
  }

  function setSleep(value: NarrationSleep) {
    sleep.value = value
    sleepAt = Number(value) ? Date.now() + Number(value) * 60_000 : 0
  }

  /** Stops, and puts the player away. */
  function close() {
    pause()
    started++
    track.value = null
    chapter.value = null
    timeline.value = null
    upNext = null
    opening = null
    looking = null
    moveOnceLoaded = null
    time.value = 0
    status.value = 'idle'
    setSleep('off')
    shown.value = false
    if (sound) {
      sound.removeAttribute('src')
      sound.load()
    }
    if ('mediaSession' in navigator) navigator.mediaSession.metadata = null
  }

  // ---- The controls of the phone, its lock screen and headphones ----

  function setUpSystemControls() {
    if (!('mediaSession' in navigator)) return
    const actions: Partial<Record<MediaSessionAction, MediaSessionActionHandler>> = {
      play: resume,
      pause,
      stop: pause,
      seekbackward: details => skip(-(details.seekOffset || 15)),
      seekforward: details => skip(details.seekOffset || 15),
      seekto: (details) => { if (details.seekTime !== undefined) seek(details.seekTime) },
      previoustrack: previous,
      nexttrack: next,
    }
    for (const [action, run] of Object.entries(actions)) {
      try {
        navigator.mediaSession.setActionHandler(action as MediaSessionAction, run)
      }
      catch {
        // This browser does not have that one.
      }
    }
    watch(playing, (now) => { navigator.mediaSession.playbackState = now ? 'playing' : 'paused' })
  }

  function tellTitle(now: NarrationTrack) {
    if (!('mediaSession' in navigator)) return
    navigator.mediaSession.metadata = new MediaMetadata({
      title: now.title,
      artist: now.bookTitle,
      album: 'Chánh Đạo',
      artwork: [{ src: new URL(libraryThumbUrl(now.book), window.location.origin).href, type: 'image/webp' }],
    })
  }

  function tellPosition() {
    if (!('mediaSession' in navigator) || !duration.value) return
    try {
      navigator.mediaSession.setPositionState?.({
        duration: duration.value,
        playbackRate: speed.value,
        position: Math.min(time.value, duration.value),
      })
    }
    catch {
      // Only for show.
    }
  }

  if (import.meta.client) {
    try {
      const saved = Number(localStorage.getItem(SPEED_KEY))
      if (NARRATION_SPEEDS.includes(saved)) speed.value = saved
    }
    catch {
      // Storage blocked.
    }
  }

  return {
    track, status, playing, time, duration, position, place, chapter, speed, sleep,
    start, pause, resume, toggle, seek, skip, previous, next, setSpeed, setSleep, close,
  }
}

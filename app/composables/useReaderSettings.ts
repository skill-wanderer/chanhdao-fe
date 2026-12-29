/**
 * Reader display settings (page colour, typeface, sizes, pages or scrolling).
 *
 * Settings are per device: a phone and a laptop usually want different sizes.
 * They are applied as attributes and CSS variables on <html>, first by a small
 * inline script before the page paints (so the reader never sees the default
 * look flash by), then by applyReaderSettings() and applyPageBox().
 */
export type ReaderTheme = 'light' | 'sepia' | 'green' | 'dark'
export type ReaderFont = 'serif' | 'literata' | 'noto' | 'sans'
export type ReaderWidth = 'narrow' | 'normal' | 'wide'
export type ReaderAlign = 'left' | 'justify'
/** "auto": pages on laptops and desktops, scrolling on smaller screens. */
export type ReaderLayoutMode = 'auto' | 'paged' | 'scroll'
export type ReaderColumns = 'auto' | 'one' | 'two'

export interface ReaderSettings {
  fontSize: number
  lineHeight: number
  font: ReaderFont
  theme: ReaderTheme
  width: ReaderWidth
  align: ReaderAlign
  layout: ReaderLayoutMode
  columns: ReaderColumns
}

export interface ReaderPageBox {
  paged: boolean
  columns: 1 | 2
  /** Width of one page (both columns), in pixels. */
  page: number
  /** Widest comfortable line when scrolling, in pixels. */
  measure: number
}

export const READER_SETTINGS_KEY = 'cd-reader-settings'
export const READER_FONT_SIZES = [15, 16, 17, 18, 19, 20, 22, 24, 26, 28, 32, 36]
export const READER_LINE_HEIGHTS = [
  { value: 1.6, label: 'Hẹp' },
  { value: 1.8, label: 'Vừa' },
  { value: 2.05, label: 'Rộng' },
]
export const READER_THEMES: { value: ReaderTheme, label: string, bg: string, fg: string }[] = [
  { value: 'light', label: 'Trắng', bg: '#FFFFFF', fg: '#1C1A17' },
  { value: 'sepia', label: 'Giấy cũ', bg: '#F6EEDD', fg: '#3B2F1E' },
  { value: 'green', label: 'Xanh dịu', bg: '#E3EFE0', fg: '#1E2A1E' },
  { value: 'dark', label: 'Tối', bg: '#141414', fg: '#DDD8CF' },
]
export const READER_FONTS: { value: ReaderFont, label: string, family: string }[] = [
  { value: 'serif', label: 'Lora', family: '\'Lora\', Georgia, serif' },
  { value: 'literata', label: 'Literata', family: '\'Literata\', Georgia, serif' },
  { value: 'noto', label: 'Noto Serif', family: '\'Noto Serif\', Georgia, serif' },
  { value: 'sans', label: 'Inter', family: '\'Inter\', system-ui, sans-serif' },
]

/** Space between the two columns of a page, in pixels. Matches reader.css. */
export const READER_COLUMN_GAP = 72

const DEFAULT_SETTINGS: ReaderSettings = {
  fontSize: 19,
  lineHeight: 1.8,
  font: 'serif',
  theme: 'light',
  width: 'normal',
  align: 'left',
  layout: 'auto',
  columns: 'auto',
}

/**
 * Page layout for a window size. `dock` is the width of the open side panel.
 * Two columns are used when each gets a comfortable line for the chosen font
 * size. Must not use anything outside itself: the boot script below embeds its
 * source.
 */
export function readerPageBox(width: number, height: number, dock: number, settings: Partial<ReaderSettings>): ReaderPageBox {
  const size = settings.fontSize || 19
  const layout = settings.layout || 'auto'
  const wanted = settings.columns || 'auto'
  const gap = 72
  const margin = width >= 768 ? 76 : 22
  const room = width - dock - margin * 2
  const measure = size * (settings.width === 'narrow' ? 29 : settings.width === 'wide' ? 45 : 36)
  const narrowest = size * (wanted === 'two' ? 12 : 23)
  const columns = wanted !== 'one' && room >= narrowest * 2 + gap ? 2 : 1
  return {
    paged: layout === 'paged' || (layout === 'auto' && width >= 1024 && height >= 480),
    columns,
    page: Math.floor(Math.min(room, columns === 2 ? measure * 2 + gap : measure)),
    measure: Math.round(measure),
  }
}

/**
 * Keeps the text hidden until the reader's own page is ready, instead of
 * flashing the start of the chapter first. Only when there is a saved place in
 * this chapter, and only while the page itself is loading: coming from another
 * page of the site, this script runs after the reader has opened. reader.css
 * shows the text anyway if it takes too long.
 */
const WAIT_FOR_PLACE = `var m=location.pathname.match(/^\\/thu-vien\\/([^/]+)\\/([^/]+)/),w=/[?&]pos=/.test(location.search);for(var i=0;m&&!w&&i<localStorage.length;i++){var k=localStorage.key(i);if(k.indexOf('cd-library:')===0){var q=(JSON.parse(localStorage.getItem(k)).progress||{})[m[1]];w=!!q&&q.chapterSlug===m[2]&&q.position>0}}if(m&&w&&document.readyState==='loading')a('waiting','')`

/** Runs in <head> before first paint; does what the apply functions below do. */
export const READER_SETTINGS_BOOT_SCRIPT = `(function(){try{var s=JSON.parse(localStorage.getItem('${READER_SETTINGS_KEY}')||'{}'),d=document.documentElement,a=function(n,v){d.setAttribute('data-reader-'+n,v)},p=function(n,v){d.style.setProperty('--r-'+n,v)},b=(${readerPageBox.toString()})(window.innerWidth,window.innerHeight,0,s);a('theme',s.theme||'light');a('font',s.font||'serif');a('align',s.align||'left');a('layout',b.paged?'paged':'scroll');a('columns',b.columns);p('font-size',(s.fontSize||${DEFAULT_SETTINGS.fontSize})+'px');p('line-height',String(s.lineHeight||${DEFAULT_SETTINGS.lineHeight}));p('page',b.page+'px');p('measure',b.measure+'px');${WAIT_FOR_PLACE}}catch(e){}})()`

export function applyReaderSettings(settings: ReaderSettings): void {
  const root = document.documentElement
  root.setAttribute('data-reader-theme', settings.theme)
  root.setAttribute('data-reader-font', settings.font)
  root.setAttribute('data-reader-align', settings.align)
  root.style.setProperty('--r-font-size', `${settings.fontSize}px`)
  root.style.setProperty('--r-line-height', String(settings.lineHeight))
  const theme = READER_THEMES.find(item => item.value === settings.theme)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme?.bg ?? '#FFFFFF')
}

export function applyPageBox(box: ReaderPageBox, dock: number, player: number): void {
  const root = document.documentElement
  root.setAttribute('data-reader-layout', box.paged ? 'paged' : 'scroll')
  root.setAttribute('data-reader-columns', String(box.columns))
  root.style.setProperty('--r-page', `${box.page}px`)
  root.style.setProperty('--r-measure', `${box.measure}px`)
  root.style.setProperty('--r-dock', `${dock}px`)
  root.style.setProperty('--r-player', `${player}px`)
}

/** The reader is at its place: show the text. */
export function showReader(): void {
  document.documentElement.removeAttribute('data-reader-waiting')
}

/** Restores the site's normal look when leaving the reader. */
export function clearReaderSettings(): void {
  const root = document.documentElement
  for (const name of ['theme', 'font', 'align', 'layout', 'columns', 'waiting']) root.removeAttribute(`data-reader-${name}`)
  for (const name of ['font-size', 'line-height', 'page', 'measure', 'dock', 'player']) root.style.removeProperty(`--r-${name}`)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#D4AF37')
}

export function useReaderSettings() {
  const settings = useLocalStorage<ReaderSettings>(READER_SETTINGS_KEY, { ...DEFAULT_SETTINGS }, {
    mergeDefaults: true,
    initOnMounted: true,
  })

  const sizeIndex = computed(() => {
    const index = READER_FONT_SIZES.indexOf(settings.value.fontSize)
    return index === -1 ? READER_FONT_SIZES.indexOf(DEFAULT_SETTINGS.fontSize) : index
  })
  const canDecrease = computed(() => sizeIndex.value > 0)
  const canIncrease = computed(() => sizeIndex.value < READER_FONT_SIZES.length - 1)

  function decreaseFont() {
    if (canDecrease.value) settings.value.fontSize = READER_FONT_SIZES[sizeIndex.value - 1]!
  }

  function increaseFont() {
    if (canIncrease.value) settings.value.fontSize = READER_FONT_SIZES[sizeIndex.value + 1]!
  }

  function reset() {
    settings.value = { ...DEFAULT_SETTINGS }
  }

  return { settings, canDecrease, canIncrease, decreaseFont, increaseFont, reset }
}

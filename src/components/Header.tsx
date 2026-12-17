import { useEffect, useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import Logo from './Logo'
import { useLanguage } from '../useLanguage'
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover'

const themes = [
  { id: 'warm', label: 'House roast', colors: ['#F5F0E8', '#32190E', '#C91F26'] },
  { id: 'garden', label: 'Garden cafe', colors: ['#F1F4EA', '#20362B', '#39745A'] },
  { id: 'berry', label: 'Berry brunch', colors: ['#FAF0EE', '#4A222B', '#AD3F50'] },
  { id: 'evening', label: 'Evening lounge', colors: ['#202A27', '#F5F0E8', '#A85A24'] },
  { id: 'palette-one', label: 'Palette one', colors: ['#F4FAFF', '#270404', '#FF0000', '#FFB000'] },
  { id: 'palette-two', label: 'Palette two', colors: ['#FFF5EB', '#200901', '#EC3D08', '#FFBEAA'] },
  { id: 'palette-three', label: 'Palette three', colors: ['#F1FFEF', '#0C2201', '#0A472E', '#A8B324'] },
] as const

const fontFamilies = [
  { label: 'Modern sans', value: "'Inter', -apple-system, 'Segoe UI', sans-serif" },
  { label: 'Classic serif', value: "Georgia, serif" },
  { label: 'Clean sans', value: "Verdana, sans-serif" },
  { label: 'System default', value: "system-ui, sans-serif" },
] as const

function savedValue(key: string, fallback: string) {
  return localStorage.getItem(key) ?? fallback
}

export default function Header() {
  const { language, setLanguage, t } = useLanguage()
  const [fontSize, setFontSize] = useState(() => savedValue('akel-font-size', '16'))
  const [fontFamily, setFontFamily] = useState(() => savedValue('akel-font-family', fontFamilies[0].value))
  const [theme, setTheme] = useState(() => savedValue('akel-theme', 'warm'))

  useEffect(() => {
    const root = document.documentElement
    root.style.fontSize = `${fontSize}px`
    root.style.setProperty('--font-family', fontFamily)
    root.style.setProperty(
      '--display-font-family',
      fontFamily === fontFamilies[0].value ? "'Playfair Display', Georgia, serif" : fontFamily,
    )
    root.dataset.theme = theme
    localStorage.setItem('akel-font-size', fontSize)
    localStorage.setItem('akel-font-family', fontFamily)
    localStorage.setItem('akel-theme', theme)
  }, [fontFamily, fontSize, theme])

  return (
    <header className="relative overflow-hidden">
      {/* decorative radial warmth */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 80% at 50% 0%, color-mix(in srgb, var(--color-accent) 6%, transparent) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute right-3 top-3 z-10 flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] p-1 shadow-sm sm:right-6 sm:top-6"
        role="group"
        aria-label={language === 'am' ? 'የቋንቋ እና የገጽ ምርጫዎች' : 'Language and display preferences'}
      >
        <button
          type="button"
          onClick={() => setLanguage('en')}
          aria-pressed={language === 'en'}
          className={`min-h-10 rounded-full px-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] ${
          language === 'en' ? 'bg-[var(--color-accent)] text-white' : 'text-[var(--color-heading)] hover:bg-[var(--color-page)]'
          }`}
        >
          English
        </button>
        <button
          type="button"
          onClick={() => setLanguage('am')}
          aria-pressed={language === 'am'}
          className={`min-h-10 rounded-full px-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] ${
          language === 'am' ? 'bg-[var(--color-accent)] text-white' : 'text-[var(--color-heading)] hover:bg-[var(--color-page)]'
          }`}
        >
          አማርኛ
        </button>
        <Popover>
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label={language === 'am' ? 'የገጽ ምርጫዎች' : 'Display preferences'}
              title={language === 'am' ? 'የገጽ ምርጫዎች' : 'Display preferences'}
              className="grid size-10 place-items-center rounded-full text-[var(--color-heading)] transition-colors hover:bg-[var(--color-page)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              <SlidersHorizontal aria-hidden="true" size={18} />
            </button>
          </PopoverTrigger>
          <PopoverContent align="end" className="max-h-[80vh] w-72 overflow-y-auto border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-heading)]">
            <div className="space-y-5">
              <section>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="font-size" className="text-sm font-semibold">Font size</label>
                  <output htmlFor="font-size" className="text-sm tabular-nums text-[var(--color-body)]">{fontSize}px</output>
                </div>
                <input
                  id="font-size"
                  type="range"
                  min="14"
                  max="20"
                  step="1"
                  value={fontSize}
                  onChange={(event) => setFontSize(event.target.value)}
                  className="w-full accent-[var(--color-accent)]"
                />
                <div className="flex justify-between text-xs text-[var(--color-body)]"><span>A</span><span className="text-base">A</span><span className="text-lg">A</span></div>
              </section>

              <section>
                <label htmlFor="font-family" className="mb-2 block text-sm font-semibold">Font family</label>
                <select
                  id="font-family"
                  value={fontFamily}
                  onChange={(event) => setFontFamily(event.target.value)}
                  className="min-h-10 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-card)] px-3 text-sm"
                >
                  {fontFamilies.map((font) => <option key={font.value} value={font.value}>{font.label}</option>)}
                </select>
              </section>

              <section>
                <h2 className="mb-2 text-sm font-semibold">Cafe themes</h2>
                <div className="grid grid-cols-2 gap-2">
                  {themes.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setTheme(option.id)}
                      aria-pressed={theme === option.id}
                      className={`flex min-h-11 items-center gap-2 rounded-md border px-2 text-left text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] ${theme === option.id ? 'border-[var(--color-accent)] ring-1 ring-[var(--color-accent)]' : 'border-[var(--color-border)]'}`}
                    >
                      <span className="flex shrink-0 gap-0.5" aria-hidden="true">
                        {option.colors.map((color) => <span key={color} className="size-3 rounded-full border border-black/10" style={{ backgroundColor: color }} />)}
                      </span>
                      {option.label}
                    </button>
                  ))}
                </div>
              </section>
            </div>
          </PopoverContent>
        </Popover>
      </div>
      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 pb-10 pt-16 text-center sm:px-6 sm:pt-20">
        <Logo size={84} />
        <h1 className="font-display mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">
          {language === 'en' ? 'Akel cafe' : 'አኬል ካፌ'}
        </h1>
        <p className="mt-3 text-lg italic text-[var(--color-body)] sm:text-xl">
          {t('Good food, warm coffee, and a seat that feels like home.')}
        </p>
        <div className="mt-6 flex items-center gap-3 text-[var(--color-accent)]">
          <span className="h-px w-10 bg-current opacity-50" />
          <span className="text-xs font-semibold uppercase tracking-[0.3em]">{t('Menu')}</span>
          <span className="h-px w-10 bg-current opacity-50" />
        </div>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--color-body)]">
          {t("Browse at your own pace — when you're ready, just call your waiter and tell them what you'd love to have.")}
        </p>
      </div>
    </header>
  )
}

import Link from 'next/link'
import { resolveImageUrl } from '@/lib/images'
import type { Category } from '@shared/types/category'

/**
 * LuckyStreakly category tabs, from sites/luckystreakly.html (`.tabs`/`.tab`):
 * white pills with the casino count beside the label, the current category
 * filled purple with its count in amber.
 *
 * A self-sizing grid — `auto-fill, minmax(170px, 1fr)` — so the tabs fill the
 * row at every width and wrap onto the next line rather than scrolling off.
 *
 * FROM `xl` THEY ARE ONE ROW, like winpalack: `grid-flow-col` + `auto-cols-fr`
 * gives one track per tab, all equal, filling the width. `auto-fill` alone
 * fits as many 170px tracks as the row holds and pushes the rest onto a second
 * line — with seven categories in a ~1160px container that is six and one, a
 * lone tab under a full row. Past MAX_ONE_ROW the wrapping grid is kept: the
 * tracks would be too narrow to read.
 *
 * The tabs carry no `whitespace-nowrap`, which is what makes this safe: a label
 * too long for its share wraps inside its own pill instead of pushing the row
 * off the side of the page.
 *
 * The tabs NAVIGATE rather than filter in place: always the canonical
 * /categories/<slug> route. The query forms (`/?category=`,
 * `/casinos?category=`) are 301'd to it at the edge (lib/seo/redirects.ts), so
 * linking either would spend a redirect per visitor and crawl budget on URLs
 * that resolve elsewhere.
 */
/** The most tabs one full-width row holds before the tracks get too narrow. */
const MAX_ONE_ROW = 7

export default function CategoryNav({
  categories,
  selected,
}: {
  categories: Category[]
  selected: string
}) {
  const oneRow = categories.length <= MAX_ONE_ROW

  return (
    <nav aria-label="Casino categories">
      <ul
        className={`grid grid-cols-1 gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(170px,1fr))] ${
          oneRow ? 'xl:auto-cols-fr xl:grid-flow-col xl:grid-cols-none' : ''
        }`}
        role="list"
      >
        {categories.map((c) => {
          const active = c.slug === selected
          return (
            <li key={c.id}>
              <Link
                href={`/categories/${c.slug}`}
                aria-current={active ? 'page' : undefined}
                className={`tab flex min-h-[52px] w-full items-center gap-2.5 rounded-full border px-[18px] text-[15px] font-semibold ${
                  active ? 'border-brand bg-brand text-white' : 'border-line bg-paper text-ink'
                }`}
              >
                {/* The category's own icon, as in the Casinos menu. A plain <img>:
                    next/image refuses SVG. alt="" because the label names it. */}
                {c.logo_path && (
                  <img src={resolveImageUrl(c.logo_path)!} alt="" width={18} height={18} className="h-[18px] w-[18px] shrink-0" />
                )}
                <span className="min-w-0 truncate">{c.name}</span>
                {typeof c.casinos_count === 'number' && (
                  <span className={`ml-auto text-[12.5px] font-bold ${active ? 'text-[#f7c97a]' : 'text-muted'}`}>{c.casinos_count}</span>
                )}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

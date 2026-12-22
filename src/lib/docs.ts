// The documentation: one Markdown file per page and language in src/docs, turned into HTML when the site is built
// (vite.config.ts). Nothing here reaches a visitor's browser. The order below is the menu's, and the way on at the foot.
import { Marked, type Tokens } from 'marked'
import { words, type Lang } from './i18n'
import { escapeHtml } from './prompt'
import type { Entry } from './search'

export const DOCS = {
  start: ['getting-started', 'using', 'dictation', 'council'],
  reference: ['prompt', 'testing', 'privacy', 'troubleshooting'],
  about: ['contributing', 'legal'],
} as const
type Group = keyof typeof DOCS
const GROUPS = Object.keys(DOCS) as Group[]

const SITE = 'https://koe.rateur.fr'
const REPO = 'https://github.com/Rateur/koe'
const LANGS: Lang[] = ['en', 'fr']

const chrome = {
  fr: {
    title: 'La doc de Koe',
    description: 'Installer Koe, lui parler, réunir le conseil, et aider à le construire.',
    groups: { start: 'Pour commencer', reference: 'Pour comprendre', about: 'Le projet' } as Record<Group, string>,
    contents: 'Toutes les pages',
    onThisPage: 'Dans cette page',
    copy: 'Copier',
    copied: 'Copié',
    note: 'À savoir',
    warning: 'Attention',
    edit: 'Corriger cette page sur GitHub',
    previous: 'Avant',
    next: 'Après',
    switchLang: 'English',
    switchLabel: 'Read this page in English',
    all: 'Vue d’ensemble',
    search: 'Chercher',
    searchLabel: 'Chercher dans la doc',
    searchClose: 'Fermer la recherche',
    close: 'Fermer',
    placeholder: 'Un mot, ou ta question',
    one: '1 résultat',
    many: '{n} résultats',
    none: 'Rien pour «\u00a0{q}\u00a0».',
    failed: 'La recherche n’a pas pu se charger. Vérifie ta connexion, puis réessaie.',
    askHtml: `Essaie un autre mot, ou <a href="${REPO}/discussions">pose ta question sur GitHub</a>.`,
  },
  en: {
    title: 'Koe’s docs',
    description: 'Install Koe, talk to it, call the council, and help build it.',
    groups: { start: 'Start here', reference: 'Understand', about: 'The project' } as Record<Group, string>,
    contents: 'All pages',
    onThisPage: 'On this page',
    copy: 'Copy',
    copied: 'Copied',
    note: 'Good to know',
    warning: 'Careful',
    edit: 'Fix this page on GitHub',
    previous: 'Before',
    next: 'Next',
    switchLang: 'Français',
    switchLabel: 'Lire cette page en français',
    all: 'Overview',
    search: 'Search',
    searchLabel: 'Search the docs',
    searchClose: 'Close the search',
    close: 'Close',
    placeholder: 'A word, or your question',
    one: '1 result',
    many: '{n} results',
    none: 'Nothing for “{q}”.',
    failed: 'The search couldn’t load. Check your connection, then try again.',
    askHtml: `Try another word, or <a href="${REPO}/discussions">ask on GitHub</a>.`,
  },
}

export const docsRoot = (lang: Lang) => (lang === 'fr' ? '/fr/docs/' : '/docs/')

/** An anchor from a heading's words, accents folded: « Réunir le conseil » → reunir-le-conseil. */
const slugify = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** French wants a no-break space before : ; ? ! % » and after «. Written as plain spaces in the files, code left alone. */
export const frenchSpaces = (markdown: string) =>
  markdown
    .split(/(```[\s\S]*?```|`[^`\n]*`)/)
    .map((part, i) => (i % 2 ? part : part.replace(/ ([;?!%»]|:(?!-))/g, '\u00a0$1').replace(/« /g, '«\u00a0')))
    .join('')

export interface Doc {
  slug: string
  title: string
  description: string
  headings: { id: string; text: string }[]
  html: string
}

const CALLOUT = /^\[!(NOTE|WARNING)\]\n?/

export function parseDoc(slug: string, lang: Lang, source: string): Doc {
  const text = source.replace(/\r\n/g, '\n')
  const front = /^---\ntitle: (.+)\ndescription: (.+)\n---\n([\s\S]*)$/.exec(lang === 'fr' ? frenchSpaces(text) : text)
  if (!front) throw new Error(`src/docs/${lang}/${slug}.md needs a front matter with a title and a description`)
  const t = chrome[lang]
  const headings: Doc['headings'] = []
  const marked: Marked = new Marked({
    gfm: true,
    renderer: {
      // A section's title links to itself, so a section can be shared.
      heading({ tokens, depth, text: words }: Tokens.Heading) {
        const id = slugify(words)
        if (depth === 2) headings.push({ id, text: words.replace(/[`*_]/g, '') })
        return `<h${depth} id="${id}"><a href="#${id}">${this.parser.parseInline(tokens)}</a></h${depth}>\n`
      },
      // The copy button is written hidden: src/docs-page.ts shows it once it can work.
      code({ text: code }: Tokens.Code) {
        return `<div class="code"><pre tabindex="0"><code>${escapeHtml(code)}</code></pre><button type="button" data-copied="${t.copied}" hidden>${t.copy}</button></div>\n`
      },
      blockquote({ tokens, text: quote }: Tokens.Blockquote) {
        const kind = CALLOUT.exec(quote)?.[1].toLowerCase() as 'note' | 'warning' | undefined
        if (!kind) return `<blockquote>${this.parser.parse(tokens)}</blockquote>\n`
        return `<div class="callout ${kind}" role="note"><p class="callout-name">${t[kind]}</p>${this.parser.parse(marked.lexer(quote.replace(CALLOUT, '')))}</div>\n`
      },
    },
  })
  const html = marked.parse(front[3], { async: false })
  // A wide table scrolls on its own instead of the page.
  return { slug, title: front[1], description: front[2], headings, html: html.replace(/<table>/g, '<div class="table"><table>').replace(/<\/table>/g, '</table></div>') }
}

export interface Page {
  path: string
  lang: Lang
  head: string
  body: string
}

type Read = (lang: Lang, slug: string) => string
const readAll = (lang: Lang, read: Read) => GROUPS.flatMap((group) => DOCS[group].map((slug) => parseDoc(slug, lang, read(lang, slug))))

/** Every page of the docs, its list first in each language. `read` gives a file's text. */
export function docsPages(read: Read): Page[] {
  return LANGS.flatMap((lang) => {
    const docs = readAll(lang, read)
    return [page(lang, docs), ...docs.map((doc) => page(lang, docs, doc))]
  })
}

/** The words a reader sees, without the tags: a block ends with a space, a word in bold keeps the comma that follows it. */
const plain = (html: string) =>
  html
    .replace(/<button[\s\S]*?<\/button>|<\/?(?:a|strong|em|code|del)\b[^>]*>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(lt|gt|quot|#39|amp);/g, (_, name: string) => ({ lt: '<', gt: '>', quot: '"', '#39': "'", amp: '&' })[name]!)
    .replace(/\s+/g, ' ')
    .trim()

/** What the search reads (src/lib/search.ts): a file for each language, one entry for each section. */
export function searchFiles(read: Read): { path: string; entries: Entry[] }[] {
  return LANGS.map((lang) => ({
    path: `${docsRoot(lang)}search.json`,
    entries: readAll(lang, read).flatMap(({ slug, title, description, headings, html }) => {
      const url = `${docsRoot(lang)}${slug}/`
      const [intro, ...sections] = html.split(/<h2 id="[^"]*">[\s\S]*?<\/h2>/)
      return [{ url, page: title, lede: description, text: `${description} ${plain(intro)}`.trim() }, ...sections.map((section, i) => ({ url: `${url}#${headings[i].id}`, page: title, section: headings[i].text, text: plain(section) }))]
    }),
  }))
}

const GLASS = '<svg class="glass" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>'

function page(lang: Lang, docs: Doc[], doc?: Doc): Page {
  const t = chrome[lang]
  const root = docsRoot(lang)
  const slug = doc ? `${doc.slug}/` : ''
  const other = docsRoot(lang === 'fr' ? 'en' : 'fr') + slug
  const { title, description } = doc ?? t
  const inGroup = (group: Group) => docs.filter(({ slug: one }) => (DOCS[group] as readonly string[]).includes(one))
  const menu = `<ul><li><a href="${root}"${doc ? '' : ' aria-current="page"'}>${t.all}</a></li></ul>` + GROUPS.map(
    (group) => `<p>${t.groups[group]}</p><ul>${inGroup(group)
      .map((one) => `<li><a href="${root}${one.slug}/"${one === doc ? ' aria-current="page"' : ''}>${one.title}</a></li>`)
      .join('')}</ul>`,
  ).join('')
  const strip = (one: Doc | undefined, label: string) => (one ? `<a class="strip" href="${root}${one.slug}/"><small>${label}</small><b>${one.title}</b></a>` : '<span></span>')
  const at = doc ? docs.indexOf(doc) : -1

  const main = doc
    ? `<article class="paper prose">${doc.html}</article>
      <p class="edit"><a href="${REPO}/edit/dev/src/docs/${lang}/${doc.slug}.md">${t.edit}</a></p>
      <nav class="way" aria-label="${t.previous}, ${t.next}">${strip(docs[at - 1], t.previous)}${strip(docs[at + 1], t.next)}</nav>`
    : GROUPS.map(
        (group) => `<section class="group"><h2>${t.groups[group]}</h2><ul>${inGroup(group)
          .map((one) => `<li><a class="strip" href="${root}${one.slug}/"><b>${one.title}</b><span>${one.description}</span></a></li>`)
          .join('')}</ul></section>`,
      ).join('')
  const toc =
    doc && doc.headings.length > 1
      ? `<nav class="toc" aria-label="${t.onThisPage}"><p>${t.onThisPage}</p><ul>${doc.headings.map(({ id, text }) => `<li><a href="#${id}">${escapeHtml(text)}</a></li>`).join('')}</ul></nav>`
      : ''

  return {
    path: root + slug,
    lang,
    head: `<title>${escapeHtml(title)}${doc ? ', Koe' : ''}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${SITE}${root}${slug}" />
    <meta property="og:image" content="${SITE}/${lang === 'fr' ? 'og' : 'og-en'}.jpg" />
    <link rel="canonical" href="${SITE}${root}${slug}" />
    ${LANGS.map((one) => `<link rel="alternate" hreflang="${one}" href="${SITE}${docsRoot(one)}${slug}" />`).join('\n    ')}`,
    body: `<header class="top">
      <a class="brand" href="/?lang=${lang}" aria-label="${words[lang].homeLabel}">{{mark}}<span>koe</span> <span class="kanji" lang="ja" aria-hidden="true">声</span></a>
      <nav class="corner">
        <a href="/?lang=${lang}#installer">${words[lang].navInstall}</a>
        <a href="${root}"${doc ? '' : ' aria-current="page"'}>${words[lang].navDocs}</a>
        <a class="wide" href="${REPO}">GitHub</a>
        <a href="${other}" hreflang="${lang === 'fr' ? 'en' : 'fr'}" aria-label="${t.switchLabel}">${t.switchLang}</a>
      </nav>
    </header>
    <div class="docs-grid${doc ? '' : ' is-index'}">
      <div class="menu">
        <button class="search-open" type="button" data-search hidden aria-label="${t.searchLabel}">${GLASS}<span>${t.search}</span><kbd>Ctrl K</kbd></button>
        <nav aria-label="${t.title}"><details><summary>${t.contents}</summary>${menu}</details></nav>
      </div>
      <main>
        <h1>${title}</h1>
        <p class="docs-lede">${description}</p>
        ${main}
      </main>
      ${toc}
    </div>
    <footer class="foot docs-foot">
      <nav class="foot-cols" aria-label="${words[lang].linksLabel}">
        <a href="${REPO}">${words[lang].navStar}</a><a href="${REPO}/discussions">${words[lang].navTalk}</a><a href="${root}contributing/">${words[lang].navHelp}</a><a href="${REPO}/blob/main/LICENSE">${words[lang].navLicense}</a><a href="${root}legal/">${words[lang].legalTitle}</a>
      </nav>
    </footer>
    <dialog class="search" aria-label="${t.searchLabel}" data-index="${root}search.json">
      <div class="search-bar">${GLASS}<input type="text" inputmode="search" enterkeyhint="go" role="combobox" aria-expanded="false" aria-controls="found" aria-autocomplete="list" autocomplete="off" spellcheck="false" aria-label="${t.searchLabel}" placeholder="${t.placeholder}" /><button type="button" aria-label="${t.searchClose}"><kbd>Esc</kbd><span>${t.close}</span></button></div>
      <p role="status" data-one="${t.one}" data-many="${t.many}" data-none="${t.none}" data-failed="${t.failed}"></p>
      <p class="search-ask" hidden>${t.askHtml}</p>
      <ul id="found" role="listbox" aria-label="${t.searchLabel}"></ul>
    </dialog>`,
  }
}

export function fillPage(template: string, { lang, head, body }: Page): string {
  const mark = /<!--mark-->([\s\S]*?)<!--\/mark-->/.exec(template)![1].trim()
  return template
    .replace(/<!--mark-->[\s\S]*?<!--\/mark-->/, '')
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace('<!--head-->', () => head)
    .replace('<!--page-->', () => body.replace('{{mark}}', mark))
}

export function sitemap(pages: Page[]): string {
  const urls = ['/', ...pages.map(({ path }) => path)].map((path) => `  <url><loc>${SITE}${path}</loc></url>`)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

// Smoke test: loads every route in headless Chrome, records console/page errors,
// failed requests, horizontal overflow, and captures desktop/mobile screenshots.
import { existsSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import puppeteer from 'puppeteer-core'

const CHROME = process.env.CHROME_PATH ?? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = process.env.BASE_URL ?? 'http://localhost:4173'
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'screenshots') + path.sep

const ROUTES = [
  { path: '/', name: 'home' },
  { path: '/#/projects', name: 'projects' },
  { path: '/#/projects/hackrx6', name: 'case-hackrx' },
  { path: '/#/projects/signaldesk', name: 'case-signaldesk' },
  { path: '/#/projects/rag-pipeline', name: 'case-rag' },
  { path: '/#/projects/autonomous-software-agent', name: 'case-agent' },
  { path: '/#/projects/claim-verifier', name: 'case-claim' },
  { path: '/#/projects/multi-agent', name: 'case-multi' },
  { path: '/#/projects/car-dealership', name: 'case-car' },
  { path: '/#/projects/electrohub', name: 'case-electro' },
  { path: '/#/about', name: 'about' },
  { path: '/#/contact', name: 'contact' },
  { path: '/#/definitely-not-a-route', name: 'notfound' },
]

mkdirSync(OUT, { recursive: true })

// Scroll through the page so IntersectionObserver-driven reveals fire, then return to top.
async function revealAll(page) {
  await page.evaluate(async () => {
    const html = document.documentElement
    const prev = html.style.scrollBehavior
    html.style.scrollBehavior = 'auto'
    let guard = 0
    while (window.scrollY + window.innerHeight < html.scrollHeight - 4 && guard < 400) {
      window.scrollBy(0, 600)
      await new Promise((r) => setTimeout(r, 60))
      guard++
    }
    await new Promise((r) => setTimeout(r, 300))
    window.scrollTo(0, 0)
    html.style.scrollBehavior = prev
  })
  await new Promise((r) => setTimeout(r, 700))
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})

let failures = 0
const report = []

async function checkRoute(viewport, route, shots) {
  const page = await browser.newPage()
  await page.setViewport(viewport)
  const errors = []
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`)
  })
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
  page.on('requestfailed', (r) => errors.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`))
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(`http ${r.status()}: ${r.url()}`)
  })

  await page.goto(BASE + route.path, { waitUntil: 'networkidle0', timeout: 30000 })
  await new Promise((r) => setTimeout(r, 600))

  const overflow = await page.evaluate(() => {
    const d = document.documentElement
    return { scrollWidth: d.scrollWidth, innerWidth: window.innerWidth, bodyScroll: document.body.scrollWidth }
  })
  const hOverflow = overflow.scrollWidth > overflow.innerWidth + 1

  // heading sanity: every route must render an h1
  const h1 = await page.evaluate(() => document.querySelector('h1')?.textContent?.trim() ?? null)

  if (shots) {
    await revealAll(page)
    const file = `${OUT}${shots.prefix}-${route.name}.png`
    await page.screenshot({ path: file, fullPage: shots.full })
    report.push(`shot: ${shots.prefix}-${route.name}.png`)
  }

  const ok = errors.length === 0 && !hOverflow && h1 !== null
  if (!ok) failures++
  report.push(
    `${ok ? 'PASS' : 'FAIL'} ${viewport.width}px ${route.path} h1="${h1}" scrollW=${overflow.scrollWidth}/${overflow.innerWidth} errors=${errors.length}`,
  )
  for (const e of errors.slice(0, 6)) report.push(`    ${e}`)
  await page.close()
}

// Desktop pass over all routes + screenshots
for (const route of ROUTES) {
  const shot =
    route.name === 'home'
      ? { prefix: 'desktop', full: true }
      : route.name === 'projects'
        ? { prefix: 'desktop', full: true }
        : route.name === 'case-hackrx'
          ? { prefix: 'desktop', full: false }
          : route.name === 'case-signaldesk'
            ? { prefix: 'desktop', full: true }
            : route.name === 'case-rag'
              ? { prefix: 'desktop', full: false }
              : undefined
  await checkRoute({ width: 1440, height: 900, deviceScaleFactor: 1 }, route, shot)
}

// Tablet + mobile overflow pass
for (const route of ROUTES) {
  await checkRoute({ width: 768, height: 1024, deviceScaleFactor: 1 }, route, undefined)
}
for (const route of ROUTES) {
  const shot = route.name === 'home' ? { prefix: 'mobile', full: true } : route.name === 'case-signaldesk' ? { prefix: 'mobile', full: true } : undefined
  await checkRoute({ width: 360, height: 740, deviceScaleFactor: 2 }, route, shot)
}

// Asset availability
const assetPage = await browser.newPage()
const assets = ['/favicon.svg', '/robots.txt', '/sitemap.xml', '/og-image.png', '/resume/Gautam-Kumar-Resume.pdf', '/images/signaldesk.webp', '/images/electrohub.webp', '/images/claim-verifier.webp']
for (const a of assets) {
  const res = await assetPage.goto(BASE + a, { waitUntil: 'domcontentloaded' }).catch(() => null)
  const status = res ? res.status() : 0
  const ok = status === 200 || status === 304
  if (!ok) failures++
  report.push(`${ok ? 'PASS' : 'FAIL'} asset ${a} -> ${status}`)
}
await assetPage.close()

await browser.close()

console.log(report.join('\n'))
console.log(failures === 0 ? 'SMOKE OK' : `SMOKE FAILURES: ${failures}`)
if (!existsSync(OUT)) process.exit(1)
process.exit(failures === 0 ? 0 : 1)
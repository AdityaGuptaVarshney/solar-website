// Drives headless Chrome (via Puppeteer / Chrome DevTools Protocol) to verify the
// build: captures console errors, checks for horizontal overflow (mobile-friendliness),
// and screenshots the page at desktop + mobile viewports while scrolling through it.
//
// Usage: node scripts/screenshot.mjs [url]
import puppeteer from 'puppeteer'
import { mkdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT = join(__dirname, '..', '.shots')
mkdirSync(OUT, { recursive: true })

const URL = process.argv[2] || 'http://localhost:4173'

// Prefer a system Chrome/Edge (the bundled Puppeteer download can be flaky).
function findBrowser() {
  if (process.env.PUPPETEER_EXECUTABLE_PATH) return process.env.PUPPETEER_EXECUTABLE_PATH
  const candidates = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  ]
  for (const c of candidates) if (existsSync(c)) return c
  return undefined // fall back to Puppeteer's bundled Chrome
}
const EXECUTABLE = findBrowser()

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900, dpr: 1, mobile: false },
  { name: 'tablet', width: 834, height: 1112, dpr: 2, mobile: true },
  { name: 'mobile', width: 390, height: 844, dpr: 3, mobile: true },
]

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function run() {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: EXECUTABLE,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
  })
  if (EXECUTABLE) console.log('Using browser:', EXECUTABLE)

  const report = { url: URL, viewports: {} }

  for (const vp of VIEWPORTS) {
    const page = await browser.newPage()
    await page.setViewport({
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: vp.dpr,
      isMobile: vp.mobile,
      hasTouch: vp.mobile,
    })

    if (process.env.REDUCED === '1') {
      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
    }

    const consoleErrors = []
    const pageErrors = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })
    page.on('pageerror', (err) => pageErrors.push(String(err)))
    page.on('requestfailed', (req) =>
      consoleErrors.push(`REQ FAIL ${req.url()} :: ${req.failure()?.errorText}`),
    )

    await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 30000 })
    await sleep(3200) // let fonts/GSAP/three settle (external CDNs may be slow)

    // Scroll through the whole page in steps to trigger ScrollTrigger animations
    const fullHeight = await page.evaluate(() => document.body.scrollHeight)
    const steps = Math.max(1, Math.ceil(fullHeight / vp.height))
    for (let i = 0; i <= steps; i++) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), i * vp.height)
      await sleep(450)
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await sleep(600)

    // Mobile-friendliness check: horizontal overflow
    const overflow = await page.evaluate(() => {
      const de = document.documentElement
      const offenders = []
      document.querySelectorAll('*').forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.right > window.innerWidth + 1.5 && r.width > 0) {
          offenders.push({
            tag: el.tagName.toLowerCase(),
            cls: (el.className && el.className.toString().slice(0, 60)) || '',
            right: Math.round(r.right),
          })
        }
      })
      return {
        scrollWidth: de.scrollWidth,
        clientWidth: de.clientWidth,
        hasOverflow: de.scrollWidth > de.clientWidth + 1,
        offenders: offenders.slice(0, 12),
      }
    })

    // Full-page screenshot
    await page.screenshot({
      path: join(OUT, `${vp.name}-full.png`),
      fullPage: true,
    })
    // Above-the-fold (hero) screenshot
    await page.screenshot({ path: join(OUT, `${vp.name}-hero.png`), fullPage: false })

    // Section-anchored viewport screenshots to review animated states
    if (vp.name === 'desktop') {
      for (const id of ['save', 'sleek', 'install', 'grid', 'app', 'power', 'end']) {
        const ok = await page.evaluate((sel) => {
          const el = document.getElementById(sel)
          if (!el) return false
          const top = el.getBoundingClientRect().top + window.scrollY
          window.scrollTo({ top: top - 40, behavior: 'instant' })
          return true
        }, id)
        if (ok) {
          await sleep(900)
          await page.screenshot({ path: join(OUT, `${vp.name}-${id}.png`), fullPage: false })
        }
      }
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
      await sleep(400)
    }

    report.viewports[vp.name] = {
      size: `${vp.width}x${vp.height}`,
      scrollHeight: fullHeight,
      overflow,
      consoleErrors,
      pageErrors,
    }
    await page.close()
  }

  await browser.close()

  console.log('\n=========== VERIFICATION REPORT ===========')
  for (const [name, r] of Object.entries(report.viewports)) {
    console.log(`\n### ${name} (${r.size})`)
    console.log(`  page height: ${r.scrollHeight}px`)
    console.log(
      `  horizontal overflow: ${r.overflow.hasOverflow ? 'YES ⚠ (scrollW ' + r.overflow.scrollWidth + ' > clientW ' + r.overflow.clientWidth + ')' : 'none ✓'}`,
    )
    if (r.overflow.offenders.length) {
      console.log('  overflow offenders:')
      r.overflow.offenders.forEach((o) => console.log(`    - <${o.tag} class="${o.cls}"> right=${o.right}`))
    }
    console.log(`  console errors: ${r.consoleErrors.length}`)
    r.consoleErrors.slice(0, 10).forEach((e) => console.log(`    ✗ ${e}`))
    console.log(`  page errors: ${r.pageErrors.length}`)
    r.pageErrors.slice(0, 10).forEach((e) => console.log(`    ✗ ${e}`))
  }
  console.log('\nScreenshots written to .shots/')
  console.log('===========================================\n')
}

run().catch((e) => {
  console.error('Screenshot run failed:', e)
  process.exit(1)
})

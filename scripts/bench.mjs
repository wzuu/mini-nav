import { chromium } from '@playwright/test'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
const browser = await chromium.launch({
  executablePath: process.env.ISLET_BROWSER,
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ viewport: { width: 900, height: 600 } })
  await page.goto(pathToFileURL(resolve('output/微观导航主页.html')).href)
  await page.click('#settings')
  await page.selectOption('#quality', 'smooth')
  await page.click('#close')
  await page.click('#manage')
  await page.click('#restore')
  page.on('dialog', (d) => d.accept())
  await page.click('#confirm')
  const data = await page.evaluate(() => JSON.parse(localStorage['islet.people.v1']))
  for (const count of [10, 30, 50, 100]) {
    await page.evaluate(
      ({ count, data }) =>
        localStorage.setItem(
          'islet.people.v1',
          JSON.stringify(Array.from({ length: count }, (_, i) => ({ ...data[i % 10], id: String(i + 1) }))),
        ),
      { count, data },
    )
    await page.reload()
    await page.waitForSelector('#labels button')
    console.log(
      count,
      await page.evaluate(async () => {
        const start = performance.now()
        const stats = document.querySelector('#stats')
        let last = start
        const frames = []
        for (let i = 0; i < 25 || last - start < 3200; i++) {
          window.dispatchEvent(new Event('pointermove'))
          await new Promise(requestAnimationFrame)
          const t = performance.now()
          frames.push(t - last)
          last = t
        }
        return {
          readyMs: Math.round(start),
          callbackFps: Math.round((frames.length * 1000) / (last - start)),
          renderFps: Math.round(1000 / Number(stats.dataset.frameMs)),
          ...stats.dataset,
          p95ms: Math.round(frames.sort((a, b) => a - b)[Math.ceil(frames.length * 0.95) - 1]),
          heapMB: Math.round(performance.memory.usedJSHeapSize / 1048576),
        }
      }),
    )
  }
} finally {
  await browser.close()
}

import { test, expect } from '@playwright/test'
import { resolve } from 'node:path'

const site = 'https://wzuu.github.io/mini-nav/'
const suggest = 'https://cards.3kkk.cn/api/v1/suggest'

async function serveBuild(page) {
  await page.route(suggest, (route) => route.fulfill({ json: { ok: true, words: ['GitHub 教程'] } }))
  // Serve the local build under the allowed origin without updating GitHub Pages.
  await page.route(site + '**', (route) => {
    const path = new URL(route.request().url()).pathname.slice('/mini-nav/'.length)
    return route.fulfill({ path: resolve('dist', path || 'index.html') })
  })
}

async function start(page, enable = true) {
  await serveBuild(page)
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === 'webgl2' ? null : get.call(this, type, ...args)
    }
    window.open = (url) => {
      window.opened = url
    }
  })
  await page.goto(site)
  if (enable) {
    await page.click('#settings')
    await page.getByLabel('搜索建议').check()
    await page.click('#close')
  }
  await page.click('#find')
  return page.locator('#searchbar input')
}

test('mobile disables local and remote suggestions without overwriting desktop settings', async ({
  page,
}) => {
  const queries = []
  page.on('request', (request) => {
    if (request.url() === suggest) queries.push(request.postDataJSON().q)
  })
  const input = await start(page)
  await input.fill('github')
  await expect(page.locator('#suggestions button')).toContainText('GitHub 教程')
  await page.setViewportSize({ width: 375, height: 740 })
  await expect(page.locator('#search-results')).toBeHidden()
  await input.fill('北京天气')
  await input.press('ArrowDown')
  await page.waitForTimeout(900)
  await expect(page.locator('#search-results')).toBeHidden()
  await expect(page.locator('#suggestions .chosen')).toHaveCount(0)
  expect(queries).toEqual(['github'])
  await input.press('Enter')
  expect(await page.evaluate(() => window.opened)).toBe(
    'https://www.baidu.com/s?wd=' + encodeURIComponent('北京天气'),
  )
  await page.click('#settings')
  await expect(page.getByLabel('搜索建议')).toBeDisabled()
  await page.fill('#pageTitle', '手机')
  await page.click('#close')
  await page.reload()
  await page.click('#find')
  await input.fill('github')
  await page.waitForTimeout(900)
  await expect(page.locator('#search-results')).toBeHidden()
  expect(queries).toEqual(['github'])
  await page.setViewportSize({ width: 900, height: 740 })
  await expect(page.locator('#suggestions')).toBeHidden()
  await page.waitForTimeout(900)
  expect(queries).toEqual(['github'])
  await input.fill('北京天气')
  await expect(page.locator('#suggestions button')).toContainText('GitHub 教程')
})

test.describe('landscape touch screens', () => {
  test.use({ hasTouch: true, viewport: { width: 844, height: 390 } })
  test('mobile search never requests suggestions', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('islet.preferences', JSON.stringify({ hidden: [], searchDefaultsVersion: 2 }))
    })
    const requests = []
    page.on('request', (request) => {
      if (request.url() === suggest) requests.push(request.url())
    })
    const input = await start(page, false)
    await input.fill('github')
    await page.waitForTimeout(900)
    await expect(page.locator('#search-results')).toBeHidden()
    expect(requests).toEqual([])
    await input.fill('example.org')
    await input.press('Enter')
    expect(await page.evaluate(() => window.opened)).toBe('https://example.org/')
  })
})

test('liquid search draws independent lenses and releases replaced results', async ({ page }) => {
  test.setTimeout(process.env.CI ? 240000 : 90000)
  await serveBuild(page)
  await page.setViewportSize({ width: 900, height: 680 })
  await page.addInitScript(() => {
    localStorage.setItem(
      'islet.preferences',
      JSON.stringify({
        uiStyle: 'liquid',
        quality: 'balanced',
        searchDefaultsVersion: 2,
        hidden: [],
      }),
    )
    window.open = (url) => {
      window.opened = url
    }
  })
  await page.goto(site)
  await page.click('#settings')
  await page.locator('.kit-tabs').getByText('按钮').click()
  await page.locator('#panel3 .kit-switch').filter({ hasText: '显示 FPS' }).locator('button').click()
  await page.click('#close')
  const stats = page.locator('.top #stats.glass')
  await expect(stats).toHaveText(/^[1-9]\d* FPS$/)
  await expect(stats.locator('canvas.optics')).toHaveCount(1)
  await expect(stats).toHaveAttribute('data-calls', /^[1-9]/)
  await expect(stats).toHaveAttribute('data-triangles', /^[1-9]/)
  await page.click('#find')
  const input = page.locator('#searchbar input')
  await input.fill('github')
  const first = page.locator('#suggestions button').first()
  await expect(first).toBeVisible()
  await expect(page.locator('#search-results > canvas')).toHaveCount(0)
  await expect(page.locator('#search-results')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  for (const selector of ['#stats', '#searchbar', '#searchbar > button', '#suggestions button']) {
    const host = page.locator(selector).first()
    await expect(host).toHaveAttribute('data-lens', '')
    await expect(host.locator(':scope > canvas.optics')).toHaveCount(1)
    await expect(host).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  }
  await input.press('ArrowDown')
  await expect(page.locator('#suggestions .chosen')).toContainText('GitHub')
  const old = await first.elementHandle()
  await input.fill('example.org')
  await expect.poll(() => old.evaluate((el) => el.querySelectorAll('canvas').length)).toBe(0)
  await expect(page.locator('#search-results')).toBeHidden()
})

test('search keeps five submitted terms, hides labels temporarily and uses the selected engine', async ({
  page,
}) => {
  const input = await start(page)
  const labels = page.locator('#labels')
  await expect(labels).toBeHidden()
  await input.press('Escape')
  await expect(labels).toBeVisible()
  await page.click('#settings')
  await page.selectOption('#engine', { label: 'Bing' })
  await page.click('#close')
  for (const q of ['词一', '词二', '词三', '词四', '词五', '词六', 'example.org']) {
    await page.click('#find')
    await input.fill(q)
    await input.press('Enter')
    await expect(input).toBeHidden()
  }
  await page.reload()
  await page.click('#find')
  const rows = page.locator('#suggestions button')
  await expect(rows).toHaveCount(5)
  await expect(rows).toContainText(['词六', '词五', '词四', '词三', '词二'])
  await rows.nth(1).click()
  expect(await page.evaluate(() => window.opened)).toBe(
    'https://www.bing.com/search?q=' + encodeURIComponent('词五'),
  )
  await expect(labels).toBeVisible()
  await page.click('#settings')
  await page.click('#tab2')
  await page.getByLabel('头顶昵称').uncheck()
  await page.click('#close')
  await page.click('#find')
  await input.press('Escape')
  await expect(labels).toBeHidden()
})

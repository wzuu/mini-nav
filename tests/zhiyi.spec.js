import { test, expect } from '@playwright/test'
import { resolve } from 'node:path'

const site = 'https://wzuu.github.io/mini-nav/'
const api = 'https://cards.3kkk.cn/api/v1/cards'
const suggest = 'https://cards.3kkk.cn/api/v1/suggest'
const query = 'RTX 5070 对比 RTX 5080'

async function serveBuild(page, live = false) {
  if (!live)
    await page.route(suggest, (route) => route.fulfill({ json: { ok: true, words: ['GitHub 教程'] } }))
  // Serve the local build under the allowed origin without updating GitHub Pages.
  await page.route(site + '**', (route) => {
    const path = new URL(route.request().url()).pathname.slice('/mini-nav/'.length)
    return route.fulfill({ path: resolve('dist', path || 'index.html') })
  })
}

async function start(page, enable = true, live = false) {
  await serveBuild(page, live)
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
    await page.getByLabel('知意卡片', { exact: true }).check()
    await page.click('#close')
  }
  await page.click('#find')
  return page.locator('#searchbar input')
}

test('card suggestions respect input, preferences and local navigation', async ({ page }) => {
  const queries = []
  await page.route(api, (route) => {
    const { q } = route.request().postDataJSON()
    queries.push(q)
    if (q === '失败') return route.fulfill({ status: 429 })
    return route.fulfill({
      json: {
        ok: true,
        q,
        cards: [
          {
            type: 'entity',
            name: '<img src=x>',
            url: 'javascript:alert(1)',
            links: [{ label: '原文', url: 'https://example.org/' }],
          },
          { type: 'future', title: '新类型' },
        ],
      },
    })
  })
  const input = await start(page)
  await input.fill('https://example.org')
  await page.waitForTimeout(800)
  await input.dispatchEvent('compositionstart')
  await input.fill('zhiyi')
  await page.waitForTimeout(800)
  await input.dispatchEvent('compositionend')
  await input.fill('github')
  await expect(page.locator('#suggestions')).toContainText('GitHub 教程')
  await input.press('ArrowDown')
  await expect(page.locator('#zhiyi')).toContainText('新类型')
  await expect(page.locator('#zhiyi img')).toHaveCount(0)
  await expect(page.locator('#zhiyi .card-link')).toHaveCount(1)
  await expect(page.locator('#suggestions .chosen')).toContainText('GitHub')
  await input.press('Enter')
  expect(await page.evaluate(() => window.opened)).toBe(
    'https://3kkk.cn/?q=' + encodeURIComponent('GitHub 教程'),
  )
  await page.click('#find')
  await input.fill('失败')
  await expect(page.locator('#zhiyi')).toContainText('仍可回车搜索')
  await input.press('Enter')
  expect(await page.evaluate(() => window.opened)).toBe('https://3kkk.cn/?q=' + encodeURIComponent('失败'))
  await page.click('#settings')
  await page.getByLabel('知意卡片', { exact: true }).uncheck()
  await page.click('#close')
  await page.click('#find')
  await input.fill('北京天气')
  await page.waitForTimeout(850)
  expect(queries).toEqual(['github', '失败'])
})

test('card requests work without AbortSignal helpers and distinguish failures', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(AbortSignal, 'any', { value: undefined })
    Object.defineProperty(AbortSignal, 'timeout', { value: undefined })
  })
  await page.route(api, (route) => {
    const { q } = route.request().postDataJSON()
    if (q === '断网') return route.abort()
    if (q === '限流') return route.fulfill({ status: 429 })
    if (q === '错误') return route.fulfill({ status: 502 })
    if (q === '异常') return route.fulfill({ json: {} })
    return route.fulfill({ json: { ok: true, cards: [{ type: 'entity', name: q }] } })
  })
  const input = await start(page)
  for (const [q, expected] of [
    ['北京天气', '北京天气'],
    ['断网', '无法连接'],
    ['限流', '429'],
    ['错误', '502'],
    ['异常', '数据异常'],
  ]) {
    await input.fill(q)
    await expect(page.locator('#zhiyi')).toContainText(expected)
  }
})

if (process.env.ZHIYI_LIVE) {
  test.use({ proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined })
  test('live card results and links', async ({ page }) => {
    page.on('requestfailed', (r) => console.log(r.url(), r.failure()))
    page.on('pageerror', (e) => console.log(e.message))
    test.setTimeout(110000)
    const input = await start(page, true, true)
    await input.press('Escape')
    await page.click('#settings')
    await page.selectOption('#engine', { label: 'Google' })
    await page.click('#close')
    await page.click('#find')
    for (const q of [query, '北京天气', 'ChatGPT']) {
      const baidu = q === '北京天气' ? page.waitForResponse(suggest) : null
      const response = page.waitForResponse(api)
      await input.fill(q)
      const result = await response
      expect(result.status()).toBe(200)
      const data = await result.json()
      expect(data.cards.some((c) => c.type === 'web')).toBe(false)
      if (baidu) {
        const words = (await (await baidu).json()).words
        expect(words.length).toBeGreaterThan(0)
        await expect(page.locator('#suggestions')).toContainText(words[0])
        console.log('Baidu', words)
      }
      const panel = page.locator('#zhiyi')
      await expect(panel.locator('article').first()).toBeVisible()
      console.log(
        q,
        data.cards.map((c) => c.type),
        (await panel.innerText()).slice(0, 350),
      )
      if (q === query) {
        await expect(panel.locator('article')).toHaveCount(3)
        await expect(panel.locator('table')).toContainText('16 GB GDDR7')
        await page.locator('#search-results').screenshot({ path: 'output/zhiyi.png' })
        await page.setViewportSize({ width: 900, height: 730 })
        expect(await panel.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
      } else if (q === '北京天气') {
        await expect(panel).toContainText(String(data.cards[0].current.temp))
      } else {
        await panel.locator('button').first().click()
        expect(await page.evaluate(() => window.opened)).toMatch(/^https:\/\/chatgpt.com/)
      }
    }
  })
}

test('legacy defaults stay private and glass cards can be enabled alone', async ({ page }) => {
  const queries = []
  await page.setViewportSize({ width: 900, height: 740 })
  await page.addInitScript(() => {
    if (!localStorage.getItem('islet.preferences'))
      localStorage.setItem(
        'islet.preferences',
        JSON.stringify({ uiStyle: 'liquid', hidden: [], title: '已保存' }),
      )
  })
  await page.route(api, (route) => {
    const { q } = route.request().postDataJSON()
    queries.push(q)
    return route.fulfill({ json: { ok: true, cards: [{ type: 'entity', name: q }] } })
  })
  const input = await start(page, false)
  await expect(page).toHaveTitle('已保存')
  const panel = page.locator('#search-results')
  await input.fill('github')
  await page.waitForTimeout(900)
  await expect(panel).toBeHidden()
  expect(queries).toEqual([])
  await input.press('Escape')
  await page.click('#settings')
  await expect(page.getByLabel('搜索建议')).not.toBeChecked()
  await page.getByLabel('知意卡片', { exact: true }).check()
  await page.click('#close')
  await page.reload()
  await page.click('#find')
  await input.fill('github')
  await expect(page.locator('#zhiyi article')).toHaveText('github')
  await expect(page.locator('#suggestions')).toBeHidden()
  await expect(page.locator('#zhiyi article')).toHaveCSS('backdrop-filter', /blur/)
  const bar = await page.locator('#searchbar').boundingBox()
  const gear = await page.locator('#settings').boundingBox()
  expect(bar.x + bar.width).toBeLessThanOrEqual(gear.x)
  expect(queries).toEqual(['github'])
  await input.press('Escape')
  await page.click('#settings')
  page.once('dialog', (dialog) => dialog.accept())
  await page.click('#resetPrefs')
  await expect(page.getByLabel('搜索建议')).not.toBeChecked()
  await expect(page.getByLabel('知意卡片', { exact: true })).not.toBeChecked()
})

test('mobile disables local and remote suggestions without overwriting desktop settings', async ({
  page,
}) => {
  const queries = []
  await page.route(api, (route) => {
    const { q } = route.request().postDataJSON()
    queries.push(q)
    return route.fulfill({ json: { ok: true, cards: [{ type: 'entity', name: q }] } })
  })
  const input = await start(page)
  await input.fill('github')
  await expect(page.locator('#zhiyi article')).toHaveText('github')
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
    'https://3kkk.cn/?q=' + encodeURIComponent('北京天气'),
  )
  await page.click('#settings')
  await expect(page.getByLabel('搜索建议')).toBeDisabled()
  await expect(page.getByLabel('知意卡片', { exact: true })).toBeDisabled()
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
  await expect(page.locator('#zhiyi article')).toHaveText('北京天气')
})

test.describe('landscape touch screens', () => {
  test.use({ hasTouch: true, viewport: { width: 844, height: 390 } })
  test('mobile search never requests cards, even with both desktop options on', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('islet.preferences', JSON.stringify({ hidden: [], searchDefaultsVersion: 2 }))
    })
    const requests = []
    await page.route(api, (route) => {
      requests.push(route.request().url())
      return route.abort()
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
  await page.route(api, (route) =>
    route.fulfill({
      json: {
        ok: true,
        cards: Array.from({ length: 6 }, (_, i) => ({
          type: 'entity',
          name: '网站 ' + i,
          description: '网站介绍',
          links: [{ label: '访问网站', url: 'https://example.org/' + i }],
        })),
      },
    }),
  )
  await page.goto(site)
  await page.click('#find')
  const input = page.locator('#searchbar input')
  await input.fill('github')
  const first = page.locator('#zhiyi article').first()
  await expect(first).toBeVisible()
  await expect(page.locator('#search-results > canvas')).toHaveCount(0)
  await expect(page.locator('#search-results')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  for (const selector of [
    '#searchbar',
    '#searchbar > button',
    '#suggestions button',
    '#zhiyi button.add-resident',
    '#zhiyi article',
    '#zhiyi button',
  ]) {
    const host = page.locator(selector).first()
    await expect(host).toHaveAttribute('data-lens', '')
    await expect(host.locator(':scope > canvas.optics')).toHaveCount(1)
    await expect(host).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  }
  await input.press('ArrowDown')
  await expect(page.locator('#suggestions .chosen')).toContainText('GitHub')
  const last = page.locator('#zhiyi article').last()
  await last.scrollIntoViewIfNeeded()
  await expect(last.locator('button.add-resident[data-lens] > canvas.optics')).toBeVisible()
  await last.locator('.add-resident').click()
  await expect(last.locator('.add-resident')).toBeDisabled()
  await last.getByRole('button', { name: '访问网站', exact: true }).click()
  expect(await page.evaluate(() => window.opened)).toBe('https://example.org/5')
  await expect(page.locator('#search-results .optics')).toHaveCount(0)
  await page.click('#find')
  await input.fill('github')
  await expect(first.locator('button.add-resident[data-lens]')).toBeVisible()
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

test('web-only results and pending searches stay silent, links create unique residents', async ({ page }) => {
  let release
  const pending = new Promise((resolve) => {
    release = resolve
  })
  await page.route(api, async (route) => {
    const { q } = route.request().postDataJSON()
    if (q === '空结果') await pending
    const cards = [
      { type: 'web', title: '网页结果', items: [{ title: '网页', url: 'https://example.org/web' }] },
    ]
    if (q !== '空结果')
      cards.push({
        type: 'entity',
        name: '示例应用',
        primary: { label: '访问官网', url: 'https://example.org' },
        links: [{ label: '产品介绍', url: 'https://example.org/product' }],
        source: { name: '示例文档', url: 'https://example.org/docs' },
      })
    await route.fulfill({ json: { ok: true, cards, notes: ['未找到结果'] } })
  })
  const input = await start(page)
  const panel = page.locator('#zhiyi')
  const request = page.waitForRequest(api)
  await input.fill('空结果')
  await request
  await expect(panel).toBeEmpty()
  await expect(panel).toBeHidden()
  const response = page.waitForResponse(api)
  release()
  await response
  await expect(panel).toBeEmpty()
  await input.fill('示例应用')
  const adds = panel.locator('.add-resident')
  await expect(adds).toHaveCount(3)
  await expect(panel).not.toContainText('网页结果')
  for (const button of await adds.all()) await button.click()
  expect(await page.evaluate(() => window.opened)).toBeUndefined()
  const people = () => page.evaluate(() => JSON.parse(localStorage['islet.people.v1']))
  const saved = await people()
  expect(saved).toHaveLength(14)
  expect(saved.slice(-3).map((p) => p.url)).toEqual([
    'https://example.org/',
    'https://example.org/product',
    'https://example.org/docs',
  ])
  for (const p of saved.slice(-3)) {
    expect(p.role).toBeTruthy()
    expect(p.coat).not.toEqual(p.hat)
    expect(p.area).toBeTruthy()
  }
  await page.reload()
  await page.click('#find')
  await input.fill('示例应用')
  await adds.first().click()
  await expect(adds.first()).toBeDisabled()
  expect(await people()).toEqual(saved)
})

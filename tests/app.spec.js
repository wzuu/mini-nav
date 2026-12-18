import { test, expect } from '@playwright/test'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
test.beforeEach(async ({ page }, info) => {
  page.on('pageerror', (e) => {
    console.error(e)
    info.annotations.push({ type: 'error', description: e.message })
  })
})
test.afterEach(({}, info) => expect(info.annotations.filter((x) => x.type === 'error')).toEqual([]))
async function start(page) {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
      return kind === 'webgl2' ? null : original.call(this, kind, ...args)
    }
  })
  await page.goto('/')
  await expect(page.locator('#loading')).toHaveCount(0)
}
test('settings and directory', async ({ page: p }) => {
  await start(p)
  await p.click('#manage')
  const heading = await p.locator('#modal-heading').innerText()
  await p.click('#restore')
  await p.click('#cancel')
  await expect(p.locator('#modal-heading')).toHaveText(heading)
  await p.uncheck('#showNames')
  await p.click('#close')
  await p.click('#settings')
  await p.fill('#pageTitle', 'test')
  await expect(p.locator('#ui')).toHaveAttribute('data-labels', 'off')
  await p.click('#close')
  await p.click('#customize')
  await p.fill('[aria-label=小岛名称]', '测试岛')
  await p.keyboard.press('Tab')
  await p.click('#close')
  await p.click('#manage')
  await p.click('#library')
  await p.locator('#directory input').first().check()
  await p.click('#erase', { trial: true })
  p.on('dialog', (d) => d.accept())
  await p.click('#erase')
  await expect(p.locator('#directory input')).toHaveCount(9)
  await p.selectOption('#scope', 'trash')
  await p.check('#all')
  await p.click('#recover')
  await p.selectOption('#scope', 'all')
  await expect(p.locator('#directory input')).toHaveCount(10)
  await p.click('#html')
  await p.setInputFiles('input[type=file]', {
    name: 'bookmarks.html',
    mimeType: 'text/html',
    buffer: Buffer.from(
      '<DL><DT><H3>工作</H3><DL><DT><A HREF="https://example.org">测试</A><DT><A HREF="https://example.org">重复</A></DL></DL>',
    ),
  })
  await p.click('.library .primary')
  await expect(p.locator('#directory input')).toHaveCount(11)
  await p.click('#close')
  await p.keyboard.press('/')
  await p.fill('[name=query]', 'baidu')
  await expect(p.locator('#suggestions')).toContainText('百度')
  await p.fill('[name=query]', 'xhs')
  await expect(p.locator('#suggestions')).toContainText('小红书')
})
for (const op of ['delete', 'new', 'edit'])
  test('cross tab ' + op, async ({ page: p, context }) => {
    const other = await context.newPage()
    await start(p)
    await start(other)
    await p.click('#settings')
    await p.click('#tab1')
    await p.check('[name=island][value="1"]')
    await p.click('#close')
    await p.keyboard.press('2')
    await p.click('#manage')
    await p.click('#restore')
    await p.click('#confirm')
    await p.click('#manage')
    if (op === 'delete') await p.locator('.delete').first().click()
    else {
      await p.click(op === 'new' ? '#create' : '[aria-label="编辑 百度"]')
      await p.fill('[name=name]', 'draft')
      await p.fill('[name=url]', 'test.example')
    }
    await other.click('#settings')
    await other.click('#tab1')
    await other.uncheck('[name=island][value="1"]')
    await expect(p.locator('#atlas')).toHaveAttribute('data-number', '1')
    await p.click(op === 'delete' ? '#confirm' : '#resident [type=submit]')
    await expect(p.locator('.conflict')).toBeVisible()
    expect(await p.evaluate(() => localStorage.getItem('islet.people.v1'))).toBeNull()
    if (op !== 'delete') await expect(p.locator('[name=name]')).toHaveValue('draft')
  })
test('offline islands', async ({ page: p }) => {
  test.setTimeout(90000)
  await p.setViewportSize({ width: 800, height: 600 })
  await p.addInitScript(() =>
    localStorage.setItem(
      'islet.preferences',
      JSON.stringify({ enabled: [0, 1, 2, 3, 4, 5], quality: 'smooth' }),
    ),
  )
  await p.goto(pathToFileURL(resolve('output/微观导航主页.html')).href)
  await expect(p.locator('#labels button')).toHaveCount(10)
  await p.screenshot({ path: 'test-results/home.png' })
  for (const i of [2, 3, 4, 5, 6, 1]) {
    await p.keyboard.press(String(i))
    await expect(p.locator('#atlas')).toHaveAttribute('data-number', String(i))
    await p.waitForFunction(
      () =>
        !document.querySelector('#labels').hidden &&
        document.querySelector('#labels').childElementCount ===
          (localStorage['islet.island'] === '0' ? 10 : 0),
    )
    await p.screenshot({ path: 'test-results/island-' + i + '.png' })
  }
  await p.setViewportSize({ width: 390, height: 844 })
  await p.click('#settings')
  await expect(p.locator('#customize')).toBeHidden()
  await expect(p.getByRole('tab')).toHaveCount(4)
  await p.screenshot({ path: 'test-results/mobile.png' })
})
test('merge, reject invalid IDs and preserve settings', async ({ page: p }) => {
  await start(p)
  await p.click('#settings')
  await p.click('#tab3')
  const dl = p.waitForEvent('download')
  await p.click('#backup')
  const fs = await import('node:fs/promises')
  const backup = JSON.parse(await fs.readFile(await (await dl).path(), 'utf8'))
  const send = () =>
    p.setInputFiles('#file', {
      name: 'test.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(backup)),
    })
  backup.people[0].push({ ...backup.people[0][0], url: 'https://example.com/' })
  await send()
  await expect(p.locator('#preferences footer span')).toContainText('文件无效')
  backup.people[0].at(-1).id = 'another'
  await p.check('#merge')
  p.on('dialog', (d) => d.accept())
  await Promise.all([p.waitForEvent('load'), send()])
  await p.click('#manage')
  await expect(p.locator('#list .person-row')).toHaveCount(11)
  await p.click('#close')
  await p.click('#settings')
  await p.click('#tab3')
  await Promise.all([p.waitForEvent('load'), send()])
  await expect(p.locator('#loading')).toHaveCount(0)
})
test('liquid UI and fixed positions', async ({ page: p }) => {
  test.setTimeout(90000)
  await p.setViewportSize({ width: 900, height: 620 })
  await p.addInitScript(
    () =>
      localStorage.getItem('islet.preferences') ||
      localStorage.setItem('islet.preferences', JSON.stringify({ quality: 'balanced' })),
  )
  await p.goto('/')
  await p.click('#settings')
  await p.click('#tab2')
  await p.click('label:has([value=liquid]) span')
  await p.click('#close')
  await p.click('#customize')
  await p.click('#studioOptions summary')
  await p.locator('#studioOptions canvas').click({ position: { x: 130, y: 130 } })
  await p.click('#close')
  await p.reload()
  await expect(p.locator('#labels button')).toHaveCount(10)
  await p.click('#manage')
  await p.click('[aria-label="编辑 百度"]')
  await p.click('#traits summary')
  await p.selectOption('[name=mode]', 'fixed')
  await p.selectOption('[name=accessory]', 'glasses')
  await p.click('#resident [type=submit]')
  expect(await p.evaluate(() => JSON.parse(localStorage['islet.people.v1'])[0].mode)).toBe('fixed')
  await p.click('#customize')
  await p.screenshot({ path: 'test-results/liquid.png' })
  await p.click('#close')
  await p.click('#find')
  await p.fill('[name=query]', 'github')
  await p.screenshot({ path: 'test-results/search.png' })
})
test('settings, keyboard search and bulk actions', async ({ page: p }) => {
  await start(p)
  await p.click('#customize')
  await p.getByLabel('搜索栏', { exact: true }).selectOption({ label: '常驻' })
  await p.click('#close')
  await p.locator('[name=query]').fill('github')
  await p.keyboard.press('ArrowDown')
  await expect(p.locator('#suggestions .chosen')).toContainText('GitHub')
  await p.keyboard.press('Escape')
  await expect(p.locator('#searchbar')).toBeVisible()
  await p.click('#manage')
  await p.click('#library')
  await p.locator('#directory input').first().check()
  await p.click('#favorite')
  await p.selectOption('#scope', 'fav')
  await expect(p.locator('#directory input')).toHaveCount(1)
  await p.check('#all')
  await p.selectOption('#dest', '2')
  await p.click('#move')
  await expect(p.locator('#directory')).toContainText('椰风湾')
  await p.click('#close')
  await p.click('#settings')
  await p.click('#tab3')
  const download = p.waitForEvent('download')
  await p.click('#backup')
  const fs = await import('node:fs/promises')
  const data = JSON.parse(await fs.readFile(await (await download).path(), 'utf8'))
  expect(data.people[2][0].favorite).toBe(true)
  expect(data.studio.always).toBe(1)
})
test('weather, taps and shortcut suppression', async ({ page: p }) => {
  test.setTimeout(90000)
  await p.setViewportSize({ width: 800, height: 600 })
  await p.addInitScript(() =>
    localStorage.setItem('islet.preferences', JSON.stringify({ quality: 'smooth', enabled: [0, 1] })),
  )
  await p.goto('/')
  await p.click('#theme')
  await p.click('[data-mode=snow]')
  await p.click('#theme')
  await p.click('[data-mode=night]')
  await expect(p.locator('#ui')).toHaveAttribute('data-period', 'night')
  await p.keyboard.press('/')
  await p.keyboard.type('2')
  await expect(p.locator('#atlas')).toHaveAttribute('data-number', '1')
  await p.keyboard.press('Escape')
  await p.keyboard.press('h')
  await expect(p.locator('#ui')).toBeHidden()
  await p.keyboard.press('Escape')
  await p.locator('#labels button').first().click({ button: 'right', force: true })
  await expect(p.locator('#resident')).toBeVisible()
})

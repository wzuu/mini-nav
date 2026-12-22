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
async function expectPairedControls(page) {
  const controls = page.locator('#studio [role=tabpanel]:visible .pref-pair > *:visible')
  await expect(controls).toHaveCount(3)
  // Sample both controls in one frame while the dialog is opening.
  const [, left, right] = await controls.evaluateAll(nodes =>
    nodes.map(node => node.getBoundingClientRect().toJSON()),
  )
  expect(left.y).toBe(right.y)
  expect(left.x + left.width).toBeLessThanOrEqual(right.x)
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
  await p.getByLabel('搜索建议').check()
  await p.fill('#pageTitle', 'test')
  await expect(p.locator('#ui')).toHaveAttribute('data-labels', 'off')
  await p.click('#close')
  await p.click('#customize')
  await p.fill('[aria-label=小岛名称]', '测试岛')
  await p.keyboard.press('Tab')
  await p.click('#close')
  await p.click('#manage')
  await p.click('#library')
  await expect(p.locator('#searchbar input')).toHaveAttribute('placeholder', '百度搜索或输入网址')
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
  await p.fill('.library input[type=search]', 'baidu')
  await expect(p.locator('#directory')).toContainText('百度')
  await p.fill('.library input[type=search]', 'xhs')
  await expect(p.locator('#directory')).toContainText('小红书')
  await p.getByRole('button',{name:'定位',exact:true}).first().click()
  await expect(p.locator('#modal')).toBeHidden()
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
  test.setTimeout(process.env.CI ? 240000 : 90000)
  await p.setViewportSize({ width: 800, height: 600 })
  await p.addInitScript(() =>
    localStorage.setItem(
      'islet.preferences',
      JSON.stringify({ enabled: [0, 1, 2, 3, 4, 5], quality: 'smooth' }),
    ),
  )
  await p.goto(pathToFileURL(resolve('output/微观导航主页.html')).href)
  await expect(p.locator('#labels button')).toHaveCount(10)
  await expect(p.locator('#loading')).toHaveCount(0)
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
  await expect(p.getByRole('tab')).toHaveCount(7)
  await p.screenshot({ path: 'test-results/mobile.png' })
})
test('merge, reject invalid IDs and preserve settings', async ({ page: p }) => {
  await start(p)
  await p.click('#settings')
  await p.getByRole('tab', { name: '数据' }).click()
  const dl = p.waitForEvent('download')
  await p.click('#backup')
  const fs = await import('node:fs/promises')
  const backup = JSON.parse(await fs.readFile(await (await dl).path(), 'utf8'))
  expect(backup.people).toHaveLength(13)
  backup.people.length = 6
  backup.studio.layouts.length = 6
  backup.prefs.engine='知意'
  backup.prefs.hidden.push('#zhiyi','#hide')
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
  await p.getByRole('tab', { name: '数据' }).click()
  await Promise.all([p.waitForEvent('load'), send()])
  await expect(p.locator('#loading')).toHaveCount(0)
})
test('liquid UI and fixed positions', async ({ page: p }) => {
  test.setTimeout(process.env.CI ? 240000 : 90000)
  await p.setViewportSize({ width: 900, height: 620 })
  await p.addInitScript(
    () =>
      localStorage.getItem('islet.preferences') ||
      localStorage.setItem('islet.preferences', JSON.stringify({ quality: 'balanced' })),
  )
  await p.goto('/')
  await p.click('#settings')
  await p.getByLabel('搜索建议').check()
  await p.click('#tab2')
  await p.click('label:has([value=liquid]) span')
  await p.click('#close')
  await p.click('#customize')
  await p.locator('.kit-tabs').getByText('景色').click()
  await expect(p.getByRole('combobox', { name: '本岛天气' })).toBeVisible()
  await p.locator('.kit-tabs').getByText('布局').click()
  const islandName = p.getByRole('textbox', { name: '小岛名称' })
  await islandName.fill('测试岛')
  await islandName.blur()
  await p.click('#close')
  await p.reload()
  await expect(p.locator('#labels button')).toHaveCount(10)
  await p.click('#manage')
  await p.click('[aria-label="编辑 百度"]')
  await p.click('#traits summary')
  for (const [name, choice] of [['活动方式', '固定位置'], ['配饰', '眼镜']]) {
    await p.getByRole('combobox', { name }).click()
    await p.getByRole('option', { name: choice }).click()
  }
  await p.getByRole('button', { name: '保存修改' }).click()
  expect(await p.evaluate(() => JSON.parse(localStorage['islet.people.v1'])[0].mode)).toBe('fixed')
  await p.click('#customize')
  await expect(islandName).toHaveValue('测试岛')
  await p.screenshot({ path: 'test-results/liquid.png' })
  await p.click('#close')
  await p.evaluate(()=>localStorage.setItem('islet.searchHistory','["GitHub"]'))
  await p.click('#find')
  await expect(p.locator('#suggestions button[data-lens] > .optics').first()).toBeVisible()
  await p.screenshot({ path: 'test-results/search.png' })
})
test('settings, keyboard search and bulk actions', async ({ page: p }) => {
  await start(p)
  await p.click('#settings')
  await p.getByLabel('搜索建议').check()
  await p.click('#close')
  await p.click('#customize')
  await p.getByRole('tab', { name: '时钟' }).press('ArrowRight')
  await p.getByLabel('搜索栏', { exact: true }).selectOption({ label: '常驻' })
  await p.click('#close')
  await p.evaluate(()=>localStorage.setItem('islet.searchHistory','["GitHub"]'))
  await p.locator('[name=query]').click()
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
  await p.getByRole('tab', { name: '数据' }).click()
  const download = p.waitForEvent('download')
  await p.click('#backup')
  const fs = await import('node:fs/promises')
  const data = JSON.parse(await fs.readFile(await (await download).path(), 'utf8'))
  expect(data.people[2][0].favorite).toBe(true)
  expect(data.studio.always).toBe(1)
})
test('weather, taps and shortcut suppression', async ({ page: p }) => {
  test.setTimeout(process.env.CI ? 240000 : 90000)
  await p.setViewportSize({ width: 800, height: 600 })
  await p.addInitScript(() =>
    localStorage.setItem('islet.preferences', JSON.stringify({ quality: 'smooth', enabled: [0, 1] })),
  )
  await p.goto('/')
  await p.click('#theme')
  await expect(p.locator('[data-mode=autumn]')).toHaveText('晴朗')
  await expect(p.locator('.modes:not(.periods) button')).toHaveCount(15)
  await p.click('[data-mode=heavyRain]')
  await expect(p.locator('#theme')).toHaveText('大雨')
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

test('liquid form controls persist changes', async ({ page: p }) => {
  await p.addInitScript(() =>
    localStorage.setItem('islet.preferences', JSON.stringify({ uiStyle: 'liquid', quality: 'smooth' })),
  )
  test.setTimeout(process.env.CI ? 240000 : 90000)
  await p.emulateMedia({ reducedMotion: 'reduce' })
  await p.goto('/')
  await expect(p.locator('#loading')).toHaveCount(0)
  await expect(p.locator('#sound[data-lens] > canvas.optics')).toBeVisible()
  await p.click('#settings')
  await p.getByRole('combobox', { name: '链接打开方式' }).click()
  await p.getByRole('option', { name: '当前标签页' }).click()
  await p.locator('.kit-tabs').getByText('小岛').click()
  await p.locator('.kit-switch button').nth(1).click()
  await p.locator('#panel1 .kit-switch button').last().click()
  expect(await p.evaluate(() => JSON.parse(localStorage['islet.studio']).sharedZoom)).toBe(1)
  await p.locator('#panel1 .kit-switch button').last().click()
  expect(await p.evaluate(() => JSON.parse(localStorage['islet.studio']).sharedZoom)).toBeNull()
  const prefs = await p.evaluate(() => JSON.parse(localStorage['islet.preferences']))
  expect(prefs.newTab).toBe(false)
  expect(prefs.enabled).toEqual([0, 1])
  await p.click('#close')
  await p.click('#customize')
  await p.getByRole('button', { name: '保存当前视角' }).click()
  await expect(p.locator('#studio footer')).toContainText('已设为本岛默认视角')
  const tabs = p.locator('#studio .kit-tabs')
  for (const size of [{ width: 375, height: 667 }, { width: 1280, height: 720 }]) {
    await p.setViewportSize(size)
    for (const title of ['布局', '景色', '时钟', '界面', '主题', '动效']) {
      await tabs.getByText(title).click()
      if (title === '布局' || title === '景色') await expectPairedControls(p)
      await expect.poll(() => p.locator('#modal').evaluate((el) =>
        [el.scrollWidth - el.clientWidth, el.scrollHeight - el.clientHeight],
      )).toEqual([0, 0])
    }
  }
  await expect(p.getByRole('combobox', { name: '环境音' })).toBeVisible()
  await tabs.getByText('界面').click()
  await expect(p.getByRole('combobox', { name: '昵称字号' })).toBeVisible()
  await tabs.getByText('主题').click()
  await p.locator('.kit-actions').getByText('阅读预设').click()
  await tabs.getByText('界面').click()
  await expect(p.getByRole('combobox', { name: '搜索栏' })).toContainText('常驻')
  await p.click('#close')
})

test('glass directory and bookmark import', async ({ page: p }) => {
  test.setTimeout(process.env.CI ? 240000 : 90000)
  await p.emulateMedia({ reducedMotion: 'reduce' })
  await p.addInitScript(() =>
    localStorage.setItem('islet.preferences', JSON.stringify({ uiStyle: 'liquid', quality: 'smooth' })),
  )
  await p.goto('/')
  await p.click('#manage')
  const group = p.locator('.resident-actions .kit-group')
  await expect(group.locator('button').first()).toHaveAccessibleName('全岛名册与导入')
  await group.getByRole('button', { name: '恢复默认' }).click()
  await p.getByRole('button', { name: '取消', exact: true }).click()
  await group.getByRole('button', { name: '全岛名册与导入' }).click()
  const scope = p.getByRole('combobox', { name: '筛选范围' })
  await scope.click()
  await p.getByRole('option', { name: '回收站' }).click()
  await expect(p.getByRole('button', { name: '恢复', exact: true })).toBeVisible()
  await expect(p.getByRole('combobox', { name: '目标小岛' })).toBeHidden()
  await scope.click()
  await p.getByRole('option', { name: '全部小岛' }).click()
  await p.getByRole('button', { name: '导入书签' }).click()
  await expect(p.locator('.kit-button').getByRole('button', { name: '选择书签文件' })).toBeVisible()
  await p.setInputFiles('input[type=file]', {
    name: 'sample.html',
    mimeType: 'text/html',
    buffer: Buffer.from('<a href="https://example.net">测试导入</a>'),
  })
  p.on('dialog', (d) => d.accept())
  await p.locator('.kit-button').getByRole('button', { name: '导入所选' }).click()
  await expect(p.locator('#directory input')).toHaveCount(11)
})

test('city weather codes and saved island weather', async ({ page: p }) => {
  await p.addInitScript(() =>
    localStorage.setItem(
      'islet.climate',
      JSON.stringify({
        sky: 'autumn',
        period: 'day',
        live: true,
        clock: false,
        updated: 0,
        city: { name: '测试城市', latitude: 30, longitude: 120 },
      }),
    ),
  )
  await p.route('https://api.open-meteo.com/**', (route) =>
    route.fulfill({ json: { current: { weather_code: 75 } } }),
  )
  await start(p)
  await expect(p.locator('#theme')).toHaveText('大雪')
  await p.click('#customize')
  await p.getByRole('tab', { name: '景色' }).click()
  const weather = p.getByLabel('本岛天气')
  await weather.selectOption({ label: '雨夹雪' })
  await p.click('#close')
  await p.reload()
  await p.click('#customize')
  await p.getByRole('tab', { name: '景色' }).click()
  await expect(weather).toHaveValue('雨夹雪')
  await weather.selectOption({ label: '雷雨' })
  expect(await p.evaluate(() => JSON.parse(localStorage['islet.studio']).layouts[0].sky)).toBe(5)
})

test('liquid resident controls and color pickers', async ({ page: p }) => {
  test.setTimeout(process.env.CI ? 240000 : 90000)
  await p.addInitScript(() =>
    localStorage.setItem('islet.preferences', JSON.stringify({ uiStyle: 'liquid', quality: 'smooth' })),
  )
  await p.goto('/')
  await p.click('#add')
  const form = p.locator('#resident')
  await form.getByRole('combobox', { name: '职业' }).click()
  await p.getByRole('option').last().click()
  await form.getByRole('button', { name: '随机外观' }).click()
  await form.locator('summary').click()
  await form.getByRole('combobox', { name: '活动方式' }).click()
  await p.getByRole('option', { name: '固定位置' }).click()
  await expect(form.locator('[name=mode]')).toHaveValue('fixed')
  const colors = form.locator('input[type=color]')
  await expect(colors).toHaveCount(4)
  for (const input of await colors.all()) {
    await expect(input).toHaveCSS('width', '28px')
    await expect(input).toHaveCSS('height', '28px')
  }
  const zone = form.locator('.zones .kit-button button').last()
  await zone.click()
  await expect(zone).toHaveAttribute('aria-pressed', 'true')
  await form.locator('[name=name]').fill('测试村民')
  await form.locator('[name=url]').fill('https://example.org')
  await form.getByRole('button', { name: '加入海岛' }).click()
  await expect(p.locator('#modal')).not.toBeVisible()
})

test('search suggestions, classic colors and navigation defaults', async ({ page: p }) => {
  await start(p)
  const colors = await p.locator('#theme,#sound,#stats,#settings,#customize,#controls').evaluateAll(
    nodes => nodes.map(node => {
      const style = getComputedStyle(node)
      return [style.backgroundColor, style.color].join('/')
    }),
  )
  expect(new Set(colors).size).toBe(1)
  await p.click('#find')
  await expect(p.locator('#search-results')).toBeHidden()
  await p.keyboard.press('Escape')
  await p.click('#settings')
  await expect(p.locator('#target')).toHaveValue('new')
  await expect(p.getByLabel('搜索建议')).not.toBeChecked()
  await expect(p.locator('#engine option')).toHaveText(['百度', 'Google', 'Bing', 'DuckDuckGo', '搜狗', '360搜索'])
  await expect(p.locator('#search-results > *')).toHaveCount(1)
  await p.click('#close')
  await p.reload()
  await p.click('#find')
  await p.fill('[name=query]', 'github')
  await p.keyboard.press('ArrowDown')
  await expect(p.locator('#suggestions')).toBeHidden()
  await expect(p.locator('#suggestions .chosen')).toHaveCount(0)
  await p.evaluate(() => { window.open = (url, target) => { window.opened = [url, target] } })
  await p.keyboard.press('Enter')
  expect(await p.evaluate(() => window.opened)).toEqual([expect.stringContaining('github'), '_blank'])
  await p.click('#customize')
  await expect(p.locator('#modal')).toHaveCSS('width', '480px')
  await expectPairedControls(p)
  await p.getByRole('tab', { name: '景色' }).click()
  await expectPairedControls(p)
  await expect(p.getByText('布置小岛')).toHaveCount(0)
  await p.getByRole('tab', { name: '动效' }).click()
  const row = async (name) => (await p.getByRole('combobox', { name, exact: true }).boundingBox()).y
  expect(await row('环境动画')).toBe(await row('缓慢环绕'))
})

test('settings categories and performance persistence', async ({ page: p }) => {
  await start(p)
  await p.setViewportSize({ width: 375, height: 667 })
  await p.click('#settings')
  const tab = (name) => p.getByRole('tab', { name, exact: true }).click()
  const active = p.getByRole('tabpanel')
  for (const [name, count] of [['常规', 1], ['小岛', 14], ['显示', 3], ['按钮', 8], ['提示', 3]]) {
    await tab(name)
    await expect(active.getByRole('checkbox')).toHaveCount(count)
    expect(await p.locator('#modal').evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0)
  }
  await p.getByLabel('抵达提示').uncheck()
  await tab('性能')
  await p.selectOption('#quality', 'smooth')
  await p.getByLabel('帧率', { exact: true }).selectOption({ label: '极致节能' })
  await tab('按钮')
  await expect(p.getByLabel('显示 FPS')).not.toBeChecked()
  await p.getByLabel('显示 FPS').check()
  await p.reload()
  await p.click('#settings')
  await tab('提示')
  await expect(p.getByLabel('抵达提示')).not.toBeChecked()
  await tab('性能')
  await expect(p.locator('#quality')).toHaveValue('smooth')
  await expect(p.getByLabel('帧率', { exact: true })).toHaveValue('极致节能')
  await tab('按钮')
  await expect(p.getByLabel('显示 FPS')).toBeChecked()
})

test('fine quality rebuilds models and persists across reloads', async ({ page }) => {
  test.setTimeout(process.env.CI ? 240000 : 90000)
  await page.setViewportSize({ width: 800, height: 600 })
  await page.addInitScript(() => {
    window.__THREE_DEVTOOLS__ = new EventTarget()
    window.__THREE_DEVTOOLS__.addEventListener('observe', ({ detail }) => {
      if (detail.isScene && !window.islandScene) window.islandScene = detail
    })
  })
  const triangles = () => page.evaluate(() => {
    let count = 0
    window.islandScene.traverse((part) => {
      if (part.isMesh) {
        // Count the full-resolution model once, excluding alternate LOD index ranges.
        const g = part.geometry
        count += (g.userData.ranges?.[0].count ?? (g.index ?? g.attributes.position).count) / 3
      }
    })
    return count
  })
  const openQuality = async () => {
    await expect(page.locator('#loading')).toHaveCount(0)
    await page.click('#settings')
    await page.click('#tab5')
  }
  await page.goto('/')
  await openQuality()
  const high = await triangles()
  await page.selectOption('#quality', 'fine')
  const fine = await triangles()
  test.info().annotations.push({ type: 'triangles', description: JSON.stringify({ high, fine }) })
  expect(fine).toBeGreaterThan(high * 1.2)
  await page.reload()
  await openQuality()
  await expect(page.locator('#quality')).toHaveValue('fine')
  expect(await triangles()).toBe(fine)
  await page.selectOption('#quality', 'high')
  expect(await triangles()).toBe(high)
})

test('photography captures a new island without the UI', async ({ page }) => {
  test.setTimeout(150000)
  await page.setViewportSize({ width: 640, height: 440 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => {
    localStorage.setItem('islet.preferences', JSON.stringify({ enabled: [0, 6, 12], quality: 'smooth' }))
    localStorage.setItem('islet.island', '6')
  })
  await page.goto(pathToFileURL(resolve('output/微观导航主页.html')).href)
  await expect(page.locator('#loading')).toHaveCount(0)
  await expect(page.locator('#atlas')).toHaveAttribute('data-number', '7')
  await page.click('#photo')
  await expect(page.locator('#ui')).toBeHidden()
  await page.mouse.move(280, 160)
  await page.mouse.down()
  await page.mouse.move(410, 190)
  await page.mouse.up()
  await page.click('#plus')
  const png = page.waitForEvent('download')
  await page.click('#wallpaper')
  const fs = await import('node:fs/promises')
  const image = await png
  expect(image.suggestedFilename()).toMatch(/^赛博都市-.*\.png$/)
  const bytes = await fs.readFile(await image.path())
  expect(bytes.readUInt32BE(16)).toBe(1920)
  expect(bytes.readUInt32BE(20)).toBe(1320)
  expect(bytes.length).toBeGreaterThan(50000)
  await page.check('#orbitCamera')
  await page.click('#record')
  await expect(page.locator('#photography output')).toHaveText(/录制中.*[1-9]\d* 秒/)
  const video = page.waitForEvent('download')
  await page.click('#record')
  const clip = await video
  expect(clip.suggestedFilename()).toMatch(/\.(webm|mp4)$/)
  expect((await fs.stat(await clip.path())).size).toBeGreaterThan(1000)
  await page.keyboard.press('Escape')
  await expect(page.locator('#ui')).toBeVisible()
  await page.click('#atlas')
  await page.click('[data-island="12"]')
  await expect(page.locator('#atlas')).toHaveAttribute('data-number', '13')
})

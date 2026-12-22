import { enhancePanel } from './widget-host'
import {
  readPeople,
  areas,
  defaultPeople,
  limit,
  newId,
  normalize,
  peopleKey,
  validPeople,
  type Resident,
  type Area,
} from './bookmarks'
import { islands } from './islands'
import { matches, dictionary } from './search'
import { enabledIslands } from './preferences'

import {
  type Entry,
  allPeople,
  entries,
  mergePeople,
  download,
  writeAll,
  bin,
  historyList,
  binKey,
  recentKey,
} from './storage'
type Dialog = (title: string, html: string, back?: () => void) => void
export function tools(
  dialog: Dialog,
  current: () => number,
  refresh: () => void,
  open: (url: string) => void,
  locate: (id: number, p: Resident) => void,
) {
  const modal = document.querySelector<HTMLDialogElement>('#modal')!
  function library() {
    dialog(
      '全岛名册',
      `<section class="library">
 <div class="line"><input type="search" placeholder="名称、拼音、域名或小岛" aria-label="筛选村民"><select id="scope" aria-label="筛选范围"><option value="all">全部小岛</option><option value="fav">收藏</option><option value="recent">最近访问</option><option value="trash">回收站</option>${islands.map((s, i) => '<option value="' + i + '">' + s.name + '</option>').join('')}</select></div>
 <div class="line"><label><input type="checkbox" id="all"> 全选</label><small id="count"></small><button id="clearRecent">清空最近访问</button></div>
 <div id="directory"></div>
 <div class="line assignments"><select id="dest" aria-label="目标小岛">${islands.map((s, i) => '<option value="' + i + '">' + s.name + '</option>').join('')}</select><button id="move">移动到该岛</button>
 <select id="zone" aria-label="活动区域"></select><button id="assign">改区域</button></div>
 <div class="line"><div data-button-group aria-label="书签文件"><button id="html">导入书签</button><button id="export">导出所选</button></div><div data-button-group aria-label="批量管理"><button id="favorite">切换收藏</button><button id="erase">删除</button><button id="recover">恢复</button></div></div>
 <small role="status"></small></section>`,
    )
    const get = <E extends HTMLElement = HTMLButtonElement>(s: string) => modal.querySelector<E>(s)!
    const scope = get<HTMLSelectElement>('#scope'),
      query = get<HTMLInputElement>('[type=search]'),
      list = get('#directory'),
      all = get<HTMLInputElement>('#all')
    const data = allPeople(),
      trash = bin(),
      people = entries(data),
      before = JSON.stringify(data),
      oldBin = JSON.stringify(trash)
    const selected = new Set<Entry>()
    const status = get('small[role=status]')
    const destination = get<HTMLSelectElement>('#dest')
    destination.value = String(current())
    const zone = get<HTMLSelectElement>('#zone')
    function zones() {
      zone.replaceChildren(
        ...Object.keys(areas).map((a, i) => new Option(islands[+destination.value].areas[i] || '码头', a)),
      )
    }
    destination.onchange = zones
    zones()
    function save() {
      try {
        if (before !== JSON.stringify(allPeople()) || oldBin !== JSON.stringify(bin()))
          throw Error('其他页面已修改数据，请重新打开名册')
        if (!data.every(validPeople)) throw Error('每岛最多 100 人，请调整分配')
        const changes = new Map<string, string | null>([[binKey, JSON.stringify(trash.slice(0, 100))]])
        data.forEach((ps, i) => {
          if (JSON.stringify(ps) !== JSON.stringify(readPeople(i)))
            changes.set(peopleKey(i), JSON.stringify(ps))
        })
        writeAll(changes)
        refresh()
        const previous = scope.value
        library()
        const s = get<HTMLSelectElement>('#scope')
        s.value = previous
        s.dispatchEvent(new Event('change'))
      } catch (e) {
        status.textContent = String(e)
        get('.library')
          .querySelectorAll('button')
          .forEach((b) => (b.disabled = true))
      }
    }
    function draw() {
      if (!list.isConnected) return
      const key = scope.value,
        deleted = key === 'trash',
        recent = historyList()
      const shown = (deleted ? trash : people).filter(
        (x) =>
          matches(x, query.value.trim().toLowerCase()) &&
          (deleted ||
            key === 'all' ||
            String(x.island) === key ||
            (key === 'fav' && x.p.favorite) ||
            (key === 'recent' && recent.includes(x.p.url))),
      )
      if (key === 'recent') shown.sort((a, b) => recent.indexOf(a.p.url) - recent.indexOf(b.p.url))
      list.replaceChildren()
      selected.clear()
      all.checked = false
      get('#clearRecent').hidden = key !== 'recent'
      get('#recover').hidden = !deleted
      get('#erase').textContent = deleted ? '彻底删除' : '删除'
      get('.assignments').hidden = deleted
      get('#favorite').hidden = deleted
      const update = () => {
        get('#count').textContent = '已选 ' + selected.size + ' / ' + shown.length
        all.checked = !!shown.length && selected.size === shown.length
      }
      all.onchange = () => {
        list.querySelectorAll('input').forEach((c, i) => {
          c.checked = all.checked
          if (all.checked) selected.add(shown[i])
          else selected.delete(shown[i])
        })
        update()
      }
      for (const x of shown) {
        const { p, island } = x,
          row = document.createElement('div'),
          c = document.createElement('input'),
          b = document.createElement('button'),
          info = document.createElement('small')
        c.type = 'checkbox'
        c.setAttribute('aria-label', '选择 ' + p.name)
        c.onchange = () => {
          if (c.checked) selected.add(x)
          else selected.delete(x)
          update()
        }
        b.textContent = (p.favorite ? '收藏 · ' : '') + p.name
        b.title = p.url
        b.onclick = () => open(p.url)
        info.textContent =
          islands[island].name + ' · ' + (islands[island].areas[Object.keys(areas).indexOf(p.area)] || '码头')
        row.append(c, b, info)
        if (!deleted && enabledIslands().includes(island)) {
          const pin = document.createElement('button')
          pin.type = 'button'
          pin.textContent = '定位'
          pin.onclick = () => {
            modal.close()
            locate(island, p)
          }
          row.append(pin)
        }
        if (!deleted)
          for (const delta of [-1, 1]) {
            const sort = document.createElement('button')
            sort.textContent = delta < 0 ? '上移' : '下移'
            const ps = data[island],
              i = ps.indexOf(p)
            sort.disabled = !ps[i + delta]
            sort.onclick = () => {
              ps.splice(i, 1)
              ps.splice(i + delta, 0, p)
              save()
            }
            row.append(sort)
          }
        list.append(row)
      }
      if (!shown.length) list.textContent = '暂无记录'
      update()
    }
    query.oninput = draw
    scope.onchange = draw
    draw()
    enhancePanel(get('.library'))
    void dictionary(() => {
      if (query.value) draw()
    })
    get('#clearRecent').onclick = () => {
      localStorage.removeItem(recentKey)
      draw()
    }
    get('#html').onclick = () => importHTML(dialog, current(), refresh, library)
    for (const op of ['move', 'assign', 'favorite', 'erase', 'recover', 'export'])
      get('#' + op).onclick = () => {
        if (!selected.size) {
          status.textContent = '请先勾选村民'
          return
        }
        if (op === 'export') {
          download(
            {
              format: 'islet-selection',
              people: data.map((_, i) => [...selected].filter((x) => x.island === i).map((x) => x.p)),
            },
            'islet-selection',
          )
          return
        }
        if (
          op === 'erase' &&
          !confirm('确认' + get('#erase').textContent + ' ' + selected.size + ' 位村民？')
        )
          return
        const target = +destination.value
        if (op === 'recover' || op === 'move') {
          for (let i = 0; i < data.length; i++) {
            const extra = [...selected].filter((x) =>
              op === 'recover' ? x.island === i : i === target && x.island !== target,
            )
            if (extra.length + data[i].length > limit) {
              status.textContent = '目标小岛超过 100 人'
              return
            }
          }
        }
        for (const x of selected) {
          const { p, island } = x,
            ps = data[island]
          if (op === 'favorite') p.favorite = !p.favorite
          else if (op === 'assign') {
            p.area = zone.value as Area
            delete p.pin
          } else if (op === 'recover' || scope.value === 'trash') {
            trash.splice(trash.indexOf(x), 1)
            if (op === 'recover') ps.push({ ...p, id: ps.some((y) => y.id === p.id) ? newId() : p.id })
          } else if (op === 'erase') {
            ps.splice(ps.indexOf(p), 1)
            trash.unshift(x)
          } else if (op === 'move' && island !== target) {
            ps.splice(ps.indexOf(p), 1)
            data[target].push({ ...p, id: newId(), pin: undefined })
          }
        }
        save()
      }
  }
  return { library }
}

function importHTML(dialog: Dialog, current: number, refresh: () => void, back: () => void) {
  dialog(
    '导入浏览器书签',
    `<section class="library"><p>选择浏览器导出的 HTML 或名册导出的 JSON。按文件夹分配小岛，自动跳过重复网址。</p><input type="file" hidden accept=".html,.htm,.json"><button class="secondary" id="pickFile">选择书签文件</button> <small id="fileName"></small><p role="status"></p><div id="folders"></div><button class="primary" disabled>导入所选</button></section>`,
    back,
  )
  const root = document.querySelector<HTMLElement>('#modal .library')!,
    input = root.querySelector('input')!,
    status = root.querySelector<HTMLElement>('[role=status]')!,
    folders = root.querySelector('#folders')!,
    ok = root.querySelector<HTMLButtonElement>('.primary')!
  const fileName = root.querySelector('#fileName')!
  root.querySelector<HTMLButtonElement>('#pickFile')!.onclick = () => input.click()
  enhancePanel(root)
  input.onchange = async () => {
    ok.disabled = true
    folders.replaceChildren()
    try {
      const file = input.files?.[0]
      fileName.textContent = file?.name ?? ''
      if (!file) return
      if (file.size > 8 * 1024 * 1024) throw Error('文件超过 8 MB')
      const rows: { folder: string; name: string; url: string; p?: Resident; id?: number }[] = []
      const text = await file.text()
      if (/\.json$/i.test(file.name)) {
        const data = JSON.parse(text)
        if (
          data.format !== 'islet-selection' ||
          !Array.isArray(data.people) ||
          ![6, islands.length].includes(data.people.length) ||
          !data.people.every(validPeople)
        )
          throw Error('名册文件无效')
        for (const { p, island } of entries(data.people))
          rows.push({ folder: islands[island].name, name: p.name, url: p.url, p, id: island })
      } else {
        const template = document.createElement('template')
        template.innerHTML = text
        for (const a of template.content.querySelectorAll('a[href]')) {
          const url = normalize(a.getAttribute('href') || '')
          if (!url || url.length > 4096) continue
          const folder = a.closest('dl')?.previousElementSibling
          rows.push({
            folder: folder?.matches('h3') ? folder.textContent || '书签' : '未分类',
            name: (a.textContent?.trim() || new URL(url).hostname).slice(0, 48),
            url,
          })
        }
      }
      if (!rows.length || rows.length > 5000) throw Error('请选择包含 1 至 5000 条有效书签的文件')
      const groups = new Map<string, { select: HTMLSelectElement; body: HTMLElement }>()
      const choices = rows.map((row) => {
        let group = groups.get(row.folder)
        if (!group) {
          const body = document.createElement('details'),
            title = document.createElement('summary'),
            select = document.createElement('select')
          title.textContent = row.folder
          islands.forEach((s, i) => select.add(new Option(s.name, String(i))))
          select.add(new Option('跳过', '-1'))
          select.value = String(row.id ?? current)
          body.append(title, select)
          folders.append(body)
          group = { body, select }
          groups.set(row.folder, group)
        }
        const label = document.createElement('label'),
          c = document.createElement('input')
        c.type = 'checkbox'
        c.checked = true
        label.append(c, row.name)
        group.body.append(label)
        return { row, c, select: group.select }
      })
      status.textContent = '共 ' + rows.length + ' 条，展开文件夹可选择书签'
      ok.disabled = false
      ok.onclick = () => {
        try {
          const data = allPeople(),
            incoming: Resident[][] = data.map(() => [])
          for (const { row, c, select } of choices) {
            const i = +select.value
            if (i < 0 || !c.checked) continue
            const a = incoming[i]
            a.push({
              ...(row.p ?? defaultPeople(i)[a.length % 10]),
              name: row.name,
              url: row.url,
              id: newId(),
              pin: undefined,
            })
          }
          const skipped = mergePeople(data, incoming)
          if (!data.every(validPeople)) throw Error('每岛最多 100 人，请调整文件夹分配')
          if (
            !confirm(
              '新增 ' + (incoming.flat().length - skipped) + ' 条，跳过重复 ' + skipped + ' 条。确认导入？',
            )
          )
            return
          writeAll(new Map(data.map((ps, i) => [peopleKey(i), JSON.stringify(ps)])))
          refresh()
          back()
        } catch (e) {
          status.textContent = String(e)
        }
      }
    } catch (e) {
      status.textContent = String(e)
    }
  }
}

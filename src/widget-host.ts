// Keep the native forms usable while the optional React controls load.
let release: (() => void) | undefined
let generation = 0
export function clearWidgets() {
  generation++
  release?.()
  release = undefined
}

export function enhancePanel(panel: HTMLElement) {
  clearWidgets()
  const { uiStyle, webgl } = document.documentElement.dataset
  if (uiStyle !== 'liquid' || webgl === 'off') return
  const token = generation
  import('./widgets')
    .then(({ mountWidgets }) => {
      if (generation === token && panel.closest('dialog[open]')) release = mountWidgets(panel)
    })
    .catch(console.error)
}

export function bindTabs(panel: HTMLElement) {
  const tabs = Array.from(panel.querySelectorAll<HTMLButtonElement>('[role=tab]'))
  const list = panel.querySelector<HTMLElement>('.pref-tabs')!
  list.style.setProperty('--tab-count', String(tabs.length))
  tabs.forEach((tab, i) => {
    tab.onclick = () => {
      list.style.setProperty('--tab', String(i))
      tabs.forEach((t, j) => {
        t.tabIndex = i === j ? 0 : -1
        t.setAttribute('aria-selected', String(i === j))
        panel.querySelector<HTMLElement>('#panel' + j)!.hidden = i !== j
      })
    }
    tab.onkeydown = (e) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return
      e.preventDefault()
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]
      next.focus()
      next.click()
    }
  })
}

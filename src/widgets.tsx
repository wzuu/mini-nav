import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { Fragment, type ReactNode } from 'react'
import { GlassButton } from '@/vendor/liquid-glass/glass-button'
import { GlassSelect } from '@/vendor/liquid-glass/glass-select'
import { GlassTabs } from '@/vendor/liquid-glass/glass-tabs'
import { RangeSlider } from '@/vendor/liquid-glass/controls/RangeSlider'
import { Switch } from '@/vendor/liquid-glass/controls/Switch'
import { GlassActionButton } from '@/vendor/liquid-glass/glass-action-button'
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from '@/vendor/liquid-glass/glass-button-group'

// The existing form owns validation, storage, and changes from other tabs.
export function mountWidgets(panel: HTMLElement) {
  const root = createRoot(document.createDocumentFragment())
  const slots: {
    original: HTMLElement
    host: HTMLElement
    draw: () => ReactNode
  }[] = []
  function replace(original: HTMLElement, kind: string, draw: () => ReactNode) {
    const host = document.createElement('div')
    host.className = 'kit kit-' + kind
    original.after(host)
    slots.push({ original, host, draw })
  }
  function render() {
    root.render(
      slots.map(({ original, host, draw }, i) =>
        createPortal(original.closest('[role=tabpanel][hidden]') ? null : draw(), host, String(i)),
      ),
    )
  }
  function update(input: HTMLSelectElement | HTMLInputElement) {
    input.dispatchEvent(new Event('change', { bubbles: true }))
    render()
  }
  const changes = new MutationObserver(render)
  for (const group of panel.querySelectorAll<HTMLElement>('[data-button-group]')) {
    const buttons = Array.from(group.querySelectorAll('button'))
    changes.observe(group, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['disabled', 'hidden'],
    })
    replace(group, 'group', () => (
      <GlassButtonGroup
        aria-label={group.getAttribute('aria-label')!}
        material="tinted"
        className="bg-cyan-100 text-cyan-950"
      >
        {buttons
          .filter((b) => !b.hidden)
          .map((b, index) => (
            <Fragment key={b.id}>
              {index > 0 && <GlassButtonGroupSeparator />}
              <GlassButtonGroupItem
                disabled={b.disabled}
                aria-label={b.getAttribute('aria-label') ?? b.textContent!}
                title={b.title || undefined}
                className={b.id === 'erase' ? 'text-red-800' : ''}
                onClick={() => b.click()}
              >
                {b.querySelector('svg') && (
                  <span
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: b.querySelector('svg')!.outerHTML }}
                  />
                )}
                {b.textContent}
              </GlassButtonGroupItem>
            </Fragment>
          ))}
      </GlassButtonGroup>
    ))
  }
  if (panel.classList.contains('library')) {
    for (const select of panel.querySelectorAll<HTMLSelectElement>('.line > select')) {
      replace(select, 'select', () => (
        <GlassSelect
          label={select.getAttribute('aria-label')!}
          options={Array.from(select.options, (o) => ({ value: o.value, label: o.text }))}
          value={select.value}
          className="w-full!"
          onValueChange={(v) => {
            if (v === null) return
            select.value = v
            update(select)
          }}
        />
      ))
    }
  }
  const buttons = panel.classList.contains('library')
    ? '#move,#assign,#pickFile,.primary'
    : '#create,#confirm,#cancel,#random,.zones > button,#traits .pref-pair > button,#resident .actions > button'
  for (const b of panel.querySelectorAll<HTMLButtonElement>(buttons)) {
    changes.observe(b, { attributes: true, attributeFilter: ['disabled', 'aria-pressed'], childList: true })
    replace(b, 'button', () => {
      const pressed = b.getAttribute('aria-pressed')
      const icon = b.querySelector('svg')
      return (
        <GlassButton
          material="tinted"
          aria-pressed={pressed === null ? undefined : pressed === 'true'}
          className={
            b.matches('.danger,.delete') ? 'bg-red-100 text-red-900'
            : b.classList.contains('primary') || pressed === 'true'
              ? 'bg-teal-300 text-teal-950' : 'bg-cyan-100 text-cyan-950'
          }
          disabled={b.disabled}
          onClick={() => {
            b.click()
            if (b.id === 'random') render()
          }}
        >
          {icon && <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: icon.outerHTML }} />}
          {b.textContent}
        </GlassButton>
      )
    })
  }
  const tabs = Array.from(panel.querySelectorAll<HTMLButtonElement>('[role=tab]'))
  if (tabs.length) {
    const options = tabs.map((t, i) => ({
      value: String(i),
      label: t.textContent,
    }))
    replace(tabs[0].parentElement!, 'tabs', () => (
      <GlassTabs
        aria-label={tabs[0].parentElement!.getAttribute('aria-label')!}
        options={options}
        value={String(tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'))}
        onValueChange={(v) => {
          tabs[+v].click()
          render()
        }}
        className="w-full"
      />
    ))
  }
  for (const input of panel.querySelectorAll<HTMLInputElement>('.pref-pair input[type=range]')) {
    const label = input.closest('label')!
    replace(label, 'slider', () => (
      <RangeSlider
        label={label.firstChild!.textContent!}
        theme="light"
        min={+input.min}
        max={+input.max}
        step={+input.step}
        value={+input.value}
        color="#087f83"
        showValue={false}
        onChange={(v) => {
          input.value = String(v)
          update(input)
        }}
      />
    ))
  }
  for (const select of panel.querySelectorAll<HTMLSelectElement>(
    '.select-shell select, .pref-pair > label > select',
  )) {
    const label = select.closest('label') ?? select.closest<HTMLElement>('.select-shell')!
    const title = select.labels?.[0]?.firstChild?.textContent ?? ''
    const options = Array.from(select.options, (o, i) => ({
      value: String(i),
      label: o.text,
    }))
    const on = options.findIndex((o) => o.label === '开启')
    if (options.length === 2 && on >= 0 && options.some((o) => o.label === '关闭')) {
      replace(label, 'switch', () => (
        <Switch
          label={title}
          labelSide="left"
          theme="light"
          color="#087f83"
          checked={select.selectedIndex === on}
          onChange={(v) => {
            select.selectedIndex = v ? on : 1 - on
            update(select)
          }}
        />
      ))
      continue
    }
    replace(label, 'select', () => (
      <GlassSelect
        label={title}
        options={options}
        className="w-full!"
        value={String(select.selectedIndex)}
        onValueChange={(v) => {
          if (v === null) return
          select.selectedIndex = +v
          update(select)
        }}
      />
    ))
  }
  for (const input of panel.querySelectorAll<HTMLInputElement>('.switch input[type=checkbox]')) {
    const label = input.closest('label')!
    replace(label, 'switch', () => (
      <Switch
        label={label.textContent!.trim()}
        labelSide="left"
        theme="light"
        size="sm"
        color="#087f83"
        checked={input.checked}
        disabled={input.disabled}
        onChange={(v) => {
          input.checked = v
          update(input)
        }}
      />
    ))
  }
  const actions = panel.querySelector<HTMLElement>('[data-actions=layout]')
  if (actions) {
    const [save, reset] = actions.querySelectorAll('button')
    replace(actions, 'actions', () => (
      <>
        <GlassActionButton
          material="tinted"
          className="bg-teal-300 text-teal-950"
          onAction={() => save.click()}
          pendingLabel="保存中"
          successLabel="视角已保存"
          resetAfter={1800}
        >
          保存当前视角
        </GlassActionButton>
        <button type="button" className="reset-island" onClick={() => reset.click()}>
          重置本岛
        </button>
      </>
    ))
  }
  const theme = panel.querySelector<HTMLElement>('[data-actions=theme]')
  if (theme) {
    const [share, upload, reading, scenery] = theme.querySelectorAll('button')
    const pair = (first: HTMLButtonElement, second: HTMLButtonElement, label: string) => (
      <GlassButtonGroup aria-label={label} material="tinted" className="bg-cyan-100 text-cyan-950">
        <GlassButtonGroupItem onClick={() => first.click()}>{first.textContent}</GlassButtonGroupItem>
        <GlassButtonGroupSeparator />
        <GlassButtonGroupItem onClick={() => second.click()}>{second.textContent}</GlassButtonGroupItem>
      </GlassButtonGroup>
    )
    replace(theme, 'actions', () => (
      <>
        {pair(share, upload, '主题文件')}
        {pair(reading, scenery, '主题预设')}
      </>
    ))
  }
  for (const { original } of slots) original.hidden = true
  render()
  return () => {
    changes.disconnect()
    root.unmount()
    for (const { original, host } of slots) {
      original.hidden = false
      host.remove()
    }
  }
}

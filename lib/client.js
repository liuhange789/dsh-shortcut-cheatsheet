// Generated from src/client.js by scripts/build.mjs; do not edit.
;(function () {
  const registry = window.__ModuleLoader__
  if (registry === undefined || typeof registry.load !== 'function') {
    console.error('dsh-shortcut-sheet: window.__ModuleLoader__ is unavailable')
    return
  }
  registry.load({
    id: 'dsh-shortcut-sheet',
    factory: function (require) {
      var module = { exports: {} }
      var exports = module.exports
/**
 * Browser half: a "?" button in the Session header listing keyboard shortcuts
 * and every command this plugin family installs. Press "?" or Ctrl+/ to open.
 */
const React = require('react')

const h = React.createElement

const SHORTCUTS = [
  ['Enter', '发送消息'],
  ['Shift + Enter', '换行'],
  ['Esc', '关闭弹层 / 取消输入'],
  ['Ctrl + /', '打开这份快捷键面板'],
  ['/', '命令面板（表情、正则、片段、导出…）'],
  ['Ctrl + K', '会话内搜索（若已启用 chat-search）'],
  ['Ctrl + Shift + C', '复制上一条回答'],
  ['↑ / ↓', '在历史输入之间切换'],
]

const COMMANDS = [
  ['/export', '把对话导出为 Word / Markdown / 文本'],
  ['/emoji', '插入表情'],
  ['/regex', '正则测试'],
  ['/snippet', '提示词片段'],
  ['/env', '切换环境配置'],
  ['/timer', '查看本会话耗时'],
]

const chipStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '24px',
  height: '24px',
  borderRadius: '6px',
  border: 'none',
  background: 'var(--dsw-alias-surface-2, rgba(127,127,127,0.12))',
  color: 'var(--dsw-alias-text-secondary, inherit)',
  fontSize: '12px',
  cursor: 'pointer',
  userSelect: 'none',
}

const panelStyle = {
  position: 'absolute',
  top: '30px',
  right: '0',
  zIndex: 40,
  width: '340px',
  padding: '10px',
  borderRadius: '10px',
  border: '1px solid var(--dsw-alias-border, rgba(127,127,127,0.25))',
  background: 'var(--dsw-alias-surface-1, Canvas)',
  boxShadow: '0 10px 28px rgba(0,0,0,0.20)',
  fontSize: '12px',
}

const keyStyle = {
  display: 'inline-block',
  minWidth: '18px',
  padding: '1px 5px',
  borderRadius: '4px',
  border: '1px solid var(--dsw-alias-border, rgba(127,127,127,0.3))',
  background: 'var(--dsw-alias-surface-2, rgba(127,127,127,0.10))',
  fontFamily: 'ui-monospace, Consolas, monospace',
  fontSize: '11px',
  textAlign: 'center',
}

const rowStyle = { display: 'flex', justifyContent: 'space-between', gap: '8px', padding: '3px 0' }

function ShortcutSheet() {
  const [open, setOpen] = React.useState(false)
  React.useEffect(() => {
    const onKey = (event) => {
      const tag = event.target instanceof Element ? event.target.tagName : ''
      const typing = tag === 'TEXTAREA' || tag === 'INPUT' || event.target?.isContentEditable
      if ((event.key === '?' && !typing) || (event.key === '/' && (event.ctrlKey || event.metaKey))) {
        event.preventDefault()
        setOpen((value) => !value)
      } else if (event.key === 'Escape') {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])
  React.useEffect(() => {
    if (!open) return undefined
    const close = (event) => {
      if (event.target instanceof Element && event.target.closest('[data-dsh-shortcut-sheet]')) return
      setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  return h('span', { 'data-dsh-shortcut-sheet': '', style: { position: 'relative', display: 'inline-block' } },
    h('button', { type: 'button', title: 'Keyboard shortcuts (快捷键, press ?)', style: chipStyle, onClick: () => setOpen((v) => !v) }, '?'),
    open
      ? h('div', { style: panelStyle },
        h('div', { style: { fontWeight: 600, marginBottom: '4px' } }, '快捷键'),
        SHORTCUTS.map(([keys, what]) => h('div', { key: keys, style: rowStyle },
          h('span', { style: keyStyle }, keys),
          h('span', { style: { opacity: 0.8, flex: '1', textAlign: 'right' } }, what))),
        h('div', { style: { fontWeight: 600, margin: '8px 0 4px' } }, '命令'),
        COMMANDS.map(([command, what]) => h('div', { key: command, style: rowStyle },
          h('span', { style: { ...keyStyle, border: 'none', background: 'transparent', padding: 0 } }, command),
          h('span', { style: { opacity: 0.8, flex: '1', textAlign: 'right' } }, what))))
      : null)
}

module.exports = {
  name: 'shortcut-sheet',
  inject: ['slots'],
  internals: { SHORTCUTS, COMMANDS },
  apply(ctx) {
    ctx.slots.inject('conversation.session.header.actions', () => ctx.slots.register({
      name: 'conversation.session.header.actions',
      id: 'shortcut-sheet',
      order: 30,
      inject: () => ({}),
    }, ShortcutSheet))
  },
}

      return module.exports
    },
  })
})()

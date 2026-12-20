import test from 'node:test'
import assert from 'node:assert/strict'
import { apply, inject, name } from '../src/index.js'
import { CATEGORIES, SHORTCUTS, normalizePlatform, renderCategories, renderShortcuts, searchShortcuts } from '../src/core/shortcuts.js'

function mockCtx() {
  const tools = new Map()
  const commands = new Map()
  return {
    tools,
    commands,
    ctx: {
      log() {},
      tools: { register: (d) => { tools.set(d.name, d); return () => tools.delete(d.name) } },
      commands: { register: (d) => { commands.set(d.name, d); return () => commands.delete(d.name) } },
    },
  }
}

test('plugin contract: 2 tools + 1 command', () => {
  const { ctx, tools, commands } = mockCtx()
  const dispose = apply(ctx)
  assert.equal(name, 'dsh-shortcut-cheatsheet')
  assert.deepEqual([...inject].sort(), ['commands', 'tools'])
  assert.deepEqual([...tools.keys()].sort(), ['shortcuts_categories', 'shortcuts_search'])
  assert.deepEqual([...commands.keys()], ['keys'])
  dispose()
  assert.equal(tools.size, 0)
})

test('dataset sanity: categories populated, unique ids, win+mac keys all set', () => {
  for (const c of CATEGORIES) assert.ok(SHORTCUTS.some((s) => s.category === c.id), `empty category ${c.id}`)
  assert.equal(new Set(SHORTCUTS.map((s) => s.id)).size, SHORTCUTS.length)
  for (const s of SHORTCUTS) {
    assert.ok(s.keys.win && s.keys.mac, `missing keys for ${s.id}`)
    assert.ok(s.name.en && s.name.zh)
  }
})

test('search: english, chinese, key combo, category filter, platform switch', () => {
  assert.equal(searchShortcuts('command palette')[0].id, 'command-palette')
  assert.equal(searchShortcuts('复制')[0].id, 'copy')
  assert.equal(searchShortcuts('新建对话')[0].id, 'new-chat')
  assert.equal(searchShortcuts('Ctrl+K')[0].id, 'command-palette')
  const editing = searchShortcuts('', { category: 'editing', limit: 60 })
  assert.ok(editing.length >= 8 && editing.every((s) => s.category === 'editing'))
  assert.equal(searchShortcuts('zzzznope').length, 0)
  assert.equal(normalizePlatform('macOS'), 'mac')
  assert.equal(normalizePlatform('win32'), 'win')
  const winText = renderShortcuts(searchShortcuts('copy'), 'win')
  const macText = renderShortcuts(searchShortcuts('copy', { platform: 'mac' }), 'mac')
  assert.match(winText, /Windows/)
  assert.match(winText, /Ctrl\+C/)
  assert.match(macText, /macOS/)
  assert.match(macText, /⌘C/)
  assert.match(renderShortcuts([], 'win'), /No shortcut matched/)
  assert.match(renderCategories(), /editing/)
})

test('tools + command end to end', async () => {
  const { ctx, tools, commands } = mockCtx()
  apply(ctx)
  const r1 = await tools.get('shortcuts_search').execute({ query: '终端' })
  assert.match(r1, /Toggle terminal panel/)
  const r2 = await tools.get('shortcuts_search').execute({ query: '终端', platform: 'mac' })
  assert.match(r2, /macOS/)
  assert.match(r2, /⌃`/)
  const cats = await tools.get('shortcuts_categories').execute({})
  assert.match(cats, /general/)
  const cmd = await commands.get('keys').handler({ rawInput: 'mac 全屏' })
  assert.equal(cmd.kind, 'success')
  assert.match(cmd.text, /⌃⌘F/)
  const cmd2 = await commands.get('keys').handler({ rawInput: 'all' })
  assert.match(cmd2.text, /command-palette|命令面板/)
})
/** Built-in shortcut cheatsheet data: Windows/Linux and macOS keys, EN/ZH names, search. */
export const CATEGORIES = [
  { id: 'general', name: { en: 'General', zh: '通用' } },
  { id: 'chat', name: { en: 'Chat & messages', zh: '对话与消息' } },
  { id: 'editing', name: { en: 'Editing', zh: '编辑' } },
  { id: 'navigation', name: { en: 'Navigation', zh: '导航' } },
  { id: 'panels', name: { en: 'Panels & plugins', zh: '面板与插件' } },
]

// [category, id, en, zh, win, mac, keywords]
const ROWS = [
  ['general', 'command-palette', 'Command palette', '命令面板', 'Ctrl+K', '⌘K', 'command palette search commands 命令 搜索'],
  ['general', 'keyboard-shortcuts', 'Keyboard shortcuts', '快捷键速查', 'Ctrl+/', '⌘/', 'shortcuts cheatsheet help 键位 帮助 速查'],
  ['general', 'settings', 'Open settings', '打开设置', 'Ctrl+,', '⌘,', 'settings preferences config 设置 首选项'],
  ['general', 'toggle-theme', 'Toggle light / dark theme', '切换浅色/深色主题', 'Ctrl+Shift+L', '⌘⇧L', 'theme dark light 主题 深色'],
  ['general', 'quick-open', 'Quick open (file or chat)', '快速打开（文件或会话）', 'Ctrl+P', '⌘P', 'quick open file chat 快速打开 文件'],
  ['chat', 'new-chat', 'New chat', '新建对话', 'Ctrl+N', '⌘N', 'new chat session 新建 对话'],
  ['chat', 'send', 'Send message', '发送消息', 'Enter', 'Enter', 'send submit message 发送 提交'],
  ['chat', 'newline', 'Insert newline', '换行不发送', 'Shift+Enter', '⇧Enter', 'newline line break 换行'],
  ['chat', 'stop', 'Stop generating', '停止生成', 'Esc', 'Esc', 'stop cancel abort 停止 取消'],
  ['chat', 'regenerate', 'Regenerate reply', '重新生成回答', 'Ctrl+R', '⌘R', 'regenerate retry again 重新生成 重试'],
  ['chat', 'copy-reply', 'Copy last reply', '复制最后一条回复', 'Ctrl+Shift+C', '⌘⇧C', 'copy reply message 复制 回复'],
  ['chat', 'edit-message', 'Edit previous message', '编辑上一条消息', '↑', '↑', 'edit previous message 编辑 上一条'],
  ['chat', 'clear-input', 'Clear input box', '清空输入框', 'Ctrl+U', '⌘U', 'clear input 清空 输入框'],
  ['chat', 'search-sessions', 'Search all sessions', '搜索全部会话', 'Ctrl+Shift+F', '⌘⇧F', 'search sessions history find 搜索 会话 历史'],
  ['editing', 'copy', 'Copy', '复制', 'Ctrl+C', '⌘C', 'copy 复制'],
  ['editing', 'paste', 'Paste', '粘贴', 'Ctrl+V', '⌘V', 'paste 粘贴'],
  ['editing', 'cut', 'Cut', '剪切', 'Ctrl+X', '⌘X', 'cut 剪切'],
  ['editing', 'undo', 'Undo', '撤销', 'Ctrl+Z', '⌘Z', 'undo 撤销 回退'],
  ['editing', 'redo', 'Redo', '重做', 'Ctrl+Y', '⌘⇧Z', 'redo 重做'],
  ['editing', 'select-all', 'Select all', '全选', 'Ctrl+A', '⌘A', 'select all 全选'],
  ['editing', 'find', 'Find in conversation', '在当前会话内查找', 'Ctrl+F', '⌘F', 'find search in page 查找 页内搜索'],
  ['editing', 'find-replace', 'Find and replace', '查找并替换', 'Ctrl+H', '⌘⌥F', 'replace find 替换'],
  ['editing', 'bold', 'Bold', '加粗', 'Ctrl+B', '⌘B', 'bold 加粗'],
  ['editing', 'italic', 'Italic', '斜体', 'Ctrl+I', '⌘I', 'italic 斜体'],
  ['editing', 'inline-code', 'Inline code', '行内代码', 'Ctrl+E', '⌘E', 'code inline 行内代码'],
  ['editing', 'code-block', 'Code block', '代码块', 'Ctrl+Shift+E', '⌘⇧E', 'code block 代码块'],
  ['navigation', 'sidebar', 'Toggle sidebar', '展开/收起侧边栏', 'Ctrl+B', '⌘B', 'sidebar toggle 侧边栏 展开 收起'],
  ['navigation', 'next-chat', 'Next chat', '下一个对话', 'Ctrl+Tab', '⌘⌥→', 'next chat session 下一个 对话'],
  ['navigation', 'prev-chat', 'Previous chat', '上一个对话', 'Ctrl+Shift+Tab', '⌘⌥←', 'previous chat session 上一个 对话'],
  ['navigation', 'scroll-bottom', 'Scroll to bottom', '滚动到底部', 'Ctrl+End', '⌘↓', 'bottom end scroll 底部 滚到底'],
  ['navigation', 'scroll-top', 'Scroll to top', '滚动到顶部', 'Ctrl+Home', '⌘↑', 'top scroll 顶部 滚到顶'],
  ['navigation', 'focus-input', 'Focus input box', '聚焦输入框', '/', '/', 'focus input slash 聚焦 输入框'],
  ['panels', 'plugin-center', 'Open plugin center', '打开插件中心', 'Ctrl+Shift+P', '⌘⇧P', 'plugin center marketplace install 插件中心 插件市场'],
  ['panels', 'terminal-panel', 'Toggle terminal panel', '展开/收起终端面板', 'Ctrl+`', '⌃`', 'terminal shell panel 终端 面板'],
  ['panels', 'preview-panel', 'Toggle preview panel', '展开/收起预览面板', 'Ctrl+Shift+V', '⌘⇧V', 'preview markdown html 预览 面板'],
  ['panels', 'fullscreen', 'Toggle fullscreen', '全屏 / 退出全屏', 'F11', '⌃⌘F', 'fullscreen 全屏'],
  ['panels', 'zen-mode', 'Toggle focus (zen) mode', '专注模式', 'Ctrl+Shift+Z', '⌘⇧Z', 'zen focus mode 专注 模式'],
]

export const SHORTCUTS = ROWS.map(([category, id, en, zh, win, mac, keywords]) => ({
  category,
  id,
  name: { en, zh },
  keys: { win, mac },
  keywords: `${keywords} ${en} ${zh}`.toLowerCase().split(/\s+/).filter(Boolean),
}))

export function normalizePlatform(p) {
  const s = String(p ?? '').toLowerCase()
  if (s === 'mac' || s === 'macos' || s === 'darwin' || s === 'osx') return 'mac'
  return 'win'
}

export function searchShortcuts(query, options = {}) {
  const q = String(query ?? '').trim().toLowerCase()
  const category = String(options.category ?? '').trim().toLowerCase()
  const platform = normalizePlatform(options.platform)
  const limit = Math.max(1, Math.min(60, Number(options.limit ?? 20)))
  const tokens = q.split(/\s+/).filter(Boolean)
  const scored = []
  for (const s of SHORTCUTS) {
    if (category && s.category !== category) continue
    if (!tokens.length) {
      scored.push({ s, score: 0 })
      continue
    }
    let score = 0
    for (const t of tokens) {
      if (s.id === t || s.keys[platform].toLowerCase() === t) score += 40
      else if (s.name.en.toLowerCase() === t || s.name.zh === t) score += 40
      else if (s.name.en.toLowerCase().includes(t)) score += 12
      else if (s.name.zh.includes(t)) score += 12
      else if (s.keywords.some((k) => k.includes(t))) score += 5
      else {
        score = -1
        break
      }
    }
    if (score > 0) scored.push({ s, score })
  }
  scored.sort((a, b) => b.score - a.score)
  return scored.slice(0, limit).map((x) => x.s)
}

export function renderShortcuts(list, platform = 'win') {
  const p = normalizePlatform(platform)
  if (!list.length) return 'No shortcut matched. Try "复制", "copy", "新建", "search", "插件", or browse a category (general, chat, editing, navigation, panels).'
  const keyHeader = p === 'mac' ? 'macOS' : 'Windows'
  const lines = [`| 功能 (EN / 中文) | ${keyHeader} | 分类 |`, '| --- | --- | --- |']
  for (const s of list) lines.push(`| ${s.name.en} / ${s.name.zh} | \`${s.keys[p]}\` | ${s.category} |`)
  return lines.join('\n')
}

export function renderCategories() {
  return CATEGORIES.map((c) => `- ${c.id} — ${c.name.en} / ${c.name.zh} (${SHORTCUTS.filter((s) => s.category === c.id).length})`).join('\n')
}
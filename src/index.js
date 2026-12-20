import { createLogger, registerCommand, registerTool } from './kit/host.js'
import { CATEGORIES, SHORTCUTS, normalizePlatform, renderCategories, renderShortcuts, searchShortcuts } from './core/shortcuts.js'

export const name = 'dsh-shortcut-cheatsheet'
export const inject = ['commands', 'tools']

let cachedPlatform = 'win'

export function apply(ctx) {
  const log = createLogger(ctx, name)
  const disposers = []

  disposers.push(
    registerTool(ctx, {
      name: 'shortcuts_search',
      description:
        'Search the shortcut cheatsheet by function in English or Chinese (e.g. "copy", "复制", "新建对话", "search sessions", "插件") or by key combination, optionally filtered by category. Shows Windows/Linux or macOS keys.',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: {
          query: { type: 'string', description: 'Function keywords or a key combo; empty = list the category' },
          platform: { type: 'string', enum: ['win', 'mac'], description: 'Key layout to show (default win; remembered from the last call)' },
          category: { type: 'string', description: 'general, chat, editing, navigation, panels' },
          limit: { type: 'number', description: 'Max rows (default 20, max 60)' },
        },
      },
      async execute(args) {
        if (args.platform) cachedPlatform = normalizePlatform(args.platform)
        const list = searchShortcuts(args.query ?? '', { category: args.category, platform: cachedPlatform, limit: args.limit })
        log.info(`shortcuts_search "${args.query ?? ''}" → ${list.length}`)
        return renderShortcuts(list, cachedPlatform)
      },
    }),
  )

  disposers.push(
    registerTool(ctx, {
      name: 'shortcuts_categories',
      description: 'List the cheatsheet categories (general, chat, editing, navigation, panels) with how many shortcuts each has.',
      parameters: { type: 'object', additionalProperties: false, properties: {} },
      async execute() {
        return renderCategories()
      },
    }),
  )

  disposers.push(
    registerCommand(ctx, {
      name: 'keys',
      description: 'Shortcut cheatsheet: /keys [query] | /keys mac <query> | /keys categories | /keys all',
      input: '[mac] [query] | categories | all',
      handler: async (raw) => {
        const input = String(typeof raw === 'string' ? raw : raw?.rawInput ?? '').trim()
        if (input === 'categories') return renderCategories()
        let rest = input
        if (/^mac\b/.test(rest)) {
          cachedPlatform = 'mac'
          rest = rest.slice(3).trim()
        } else if (/^win\b/.test(rest)) {
          cachedPlatform = 'win'
          rest = rest.slice(3).trim()
        }
        if (rest === 'all') return renderShortcuts(SHORTCUTS, cachedPlatform)
        const list = searchShortcuts(rest, { platform: cachedPlatform, limit: 30 })
        return renderShortcuts(list, cachedPlatform)
      },
    }),
  )

  return () => {
    for (const dispose of disposers) {
      try {
        dispose?.()
      } catch {
        // best effort
      }
    }
  }
}

export { CATEGORIES, SHORTCUTS }
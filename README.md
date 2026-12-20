# Shortcut Cheatsheet — every shortcut in one table, searched in English or Chinese

No config. No API key. Offline. Zero dependencies.

- 37 shortcuts across 5 categories: general, chat & messages, editing, navigation, panels & plugins
- Shows **Windows/Linux** and **macOS** key layouts (switch with `platform: "mac"`, remembered for later calls)
- Search by function in English or Chinese (`copy`, `复制`, `新建对话`, `插件`, `search sessions`) or by key combo (`Ctrl+K`, `⌘K`)
- Filter by category; returns a compact Markdown table ready to paste into notes

DSH ≥ 0.2.0 · any model · works offline

## Install

```bash
dsh plugin --profile web add dsh-shortcut-sheet
```

Then ask "what's the shortcut for new chat?" or type:

```text
/keys 复制
/keys mac 全屏
/keys categories
/keys all
```

## Tools

| Tool | What it does |
| --- | --- |
| `shortcuts_search` | query (+ `platform`, `category`, `limit`) → Markdown table of matching shortcuts |
| `shortcuts_categories` | list the 5 categories with counts |

## Commands

| Command | What it does |
| --- | --- |
| `/keys [mac\|win] [query]` · `/keys categories` · `/keys all` | everything above from the command line |

## Compatibility

- `dsh` >= 0.2.2-rc.5 < 0.3.0, Node >= 20, MIT
- Zero dependencies, no network; data embedded

## Limits

The cheatsheet lists the common desktop/editor/chat conventions; DSH may bind a few keys differently in your version — check Settings → Keyboard if a combo does not work, and edit `src/core/shortcuts.js` to match.

---

If Shortcut Cheatsheet saved you a trip to settings, a ⭐ on [github.com/liuhange789/dsh-shortcut-cheatsheet](https://github.com/liuhange789/dsh-shortcut-cheatsheet) helps others find it.

[中文说明](./README.zh.md)
# 快捷键速查面板 — 一张表查全部快捷键，中英文一搜即得

零配置 · 零密钥 · 离线可用 · 零依赖

- 5 个分类共 37 个快捷键：通用、对话与消息、编辑、导航、面板与插件
- 同时给出 **Windows/Linux** 与 **macOS** 键位（`platform: "mac"` 切换，后续调用会记住）
- 支持中英文功能搜索（`copy`、`复制`、`新建对话`、`插件`、`搜索会话`）或按键位搜索（`Ctrl+K`、`⌘K`）
- 可按分类筛选，输出紧凑的 Markdown 表格，方便直接贴进笔记

DSH ≥ 0.2.0 · 任意模型 · 离线可用 · MIT

## 安装

```bash
dsh plugin --profile web add dsh-shortcut-sheet
```

然后问“新建对话的快捷键是什么”，或输入：

```text
/keys 复制
/keys mac 全屏
/keys categories
/keys all
```

## 工具与命令

| 工具 | 作用 |
| --- | --- |
| `shortcuts_search` | 查询（可选 `platform`、`category`、`limit`）→ 命中快捷键的 Markdown 表格 |
| `shortcuts_categories` | 列出 5 个分类及数量 |
| `/keys [mac\|win] [关键词]` · `/keys categories` · `/keys all` | 命令行入口 |

## 说明

- `dsh` >= 0.2.2-rc.5 < 0.3.0，Node >= 20，MIT；零依赖、不联网；数据内置
- 速查表收录的是常见桌面/编辑器/对话类约定；个别按键在你的 DSH 版本里可能不同，以「设置 → 键盘」为准，也可直接改 `src/core/shortcuts.js`

---

如果它帮你省去了翻设置的麻烦，欢迎在 [github.com/liuhange789/dsh-shortcut-cheatsheet](https://github.com/liuhange789/dsh-shortcut-cheatsheet) 点一个 ⭐。

[English](./README.md)
# Org Switcher for GitHub

A Chrome extension that makes it quick to jump between your GitHub organizations.

> **Version 0.1.** Early and lightly tested. It relies on undocumented GitHub internals, so a GitHub update can break it. When that happens the buttons simply don't appear.

## What it does

- **Org switcher:** a ▾ next to the owner name (or "Dashboard") in the header breadcrumb lists the dashboard, your organizations and your personal account. Type to search repositories across all of them at once.
- **Repository picker on org pages and your profile:** a "Repositories ▾" crumb after the owner name opens the owner's full repository list with a filter, sorted by last update.

<p>
  <img src="docs/switcher.png" width="640" alt="Org switcher listing the dashboard, organizations and personal account">
</p>
<p>
  <img src="docs/search.png" width="640" alt="Searching repositories across all organizations">
</p>
<p>
  <img src="docs/repos.png" width="680" alt="Repository picker on an organization page">
</p>

Keyboard: ↑/↓ to move, Enter to open, Cmd/Ctrl+Enter to open in a new tab, Esc to close.

Your organizations are detected from github.com/settings/organizations using your existing GitHub session. No token is needed and no data leaves github.com. You can add extra accounts in the extension's options.

## Install

1. Download the zip from the [latest release](../../releases/latest) and unzip it, or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and select the unzipped or cloned folder.

To update, replace the folder's contents with the new release (or `git pull`), keeping the same folder path. Then click the reload icon on the extension's card in `chrome://extensions` and refresh your GitHub tabs. If the folder moves, Chrome can't find it: remove the extension and load it again.

## Limitations

- The org list is refreshed once a day. To pick up a new org sooner, use **Re-detect organizations** in the extension's options.
- github.com only; GitHub Enterprise is not supported.

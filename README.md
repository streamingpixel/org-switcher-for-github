# Org Switcher for GitHub

A Chrome extension that makes it quick to jump between your GitHub organizations.

> **Version 0.1.** Early and lightly tested. It relies on undocumented GitHub internals, so a GitHub update can break it. When that happens the buttons simply don't appear.

## What it does

- **Org switcher:** a ▾ next to the owner name in the header breadcrumb lists your organizations and your personal account. Type to search repositories across all of them at once.
- **Repository picker on org pages and your profile:** a "Repositories ▾" crumb after the owner name opens the owner's full repository list with a filter, sorted by last update.

Keyboard: ↑/↓ to move, Enter to open, Cmd/Ctrl+Enter to open in a new tab, Esc to close.

Your organizations are detected from github.com/settings/organizations using your existing GitHub session. No token is needed and no data leaves github.com. You can add extra accounts in the extension's options.

## Install

1. Download the zip from the [latest release](../../releases/latest) and unzip it, or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and select the repository folder.

To update, pull the latest changes, click the reload icon on the extension's card in `chrome://extensions`, then refresh your GitHub tabs.

## Limitations

- The repository picker appears on organization pages and your own profile, not on other people's profiles.
- github.com only; GitHub Enterprise is not supported.

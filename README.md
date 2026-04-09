# sigstore-touchless

A Chrome extension that automates the Sigstore OAuth browser flow.

When using sigstore CLI tools (`cosign`, `gitsign`, etc.), a browser window opens to `oauth2.sigstore.dev` for OIDC authentication. This extension:

1. **Auto-selects your login provider** (GitHub, Google, or Microsoft) on the Dex login page
2. **Auto-closes the success tab** after the CLI captures the token

## Installation

1. Clone this repo
2. Open `chrome://extensions` in Chrome
3. Enable **Developer mode** (top right toggle)
4. Click **Load unpacked** and select this directory

## Configuration

Click the extension icon in the toolbar to choose your preferred login provider. The setting persists across browser sessions.

## How it works

- A content script on `oauth2.sigstore.dev/auth/auth*` reads your configured provider and clicks the matching login link automatically.
- A content script on `localhost/auth/callback` (where the CLI listens for the token) closes the tab after a 1-second delay.

## Security

This extension automates a manual step in the Sigstore OIDC login flow by automatically clicking your chosen login provider. This removes a confirmation step that would otherwise require you to explicitly select a provider each time you sign an artifact. Make sure you understand the implications before installing — any process that triggers a Sigstore signing flow in your browser will proceed without manual intervention.

The extension does not read, store, or transmit any tokens or credentials. The only data it persists is your chosen login provider via `chrome.storage.sync`.

## License

MIT — see [LICENSE](LICENSE)

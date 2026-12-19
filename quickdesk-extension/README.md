# QuickDesk — Calculator & Notepad

A lightweight browser extension for Google Chrome and Microsoft Edge, built with plain HTML, CSS, and JavaScript using Manifest V3.

## Features

- Calculator with keyboard support, parentheses, percentage, decimal values, and basic arithmetic.
- Safe arithmetic parser: it does not use `eval()`.
- Notepad with automatic local saving using `chrome.storage.local`.
- Character counter, clear button, and `.txt` download.
- No external libraries, network requests, analytics, or account required.

## Project structure

```text
quickdesk-extension/
├── manifest.json
├── popup.html
├── popup.css
├── popup.js
├── README.md
├── COPILOT_PROMPT.md
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## Run in Google Chrome

1. Extract the ZIP file.
2. Open Chrome and go to `chrome://extensions`.
3. Turn on **Developer mode**.
4. Select **Load unpacked**.
5. Choose the extracted `quickdesk-extension` folder (the folder containing `manifest.json`).
6. Pin **QuickDesk** from the Extensions menu to keep it on the toolbar.
7. Click the QuickDesk icon and switch between Calculator and Notepad.

## Run in Microsoft Edge

1. Extract the ZIP file.
2. Open Edge and go to `edge://extensions`.
3. Turn on **Developer mode**.
4. Select **Load unpacked**.
5. Choose the extracted `quickdesk-extension` folder.
6. Pin QuickDesk from the Extensions menu and click its toolbar icon.

## Use GitHub Copilot in VS Code

1. Extract the ZIP and open the `quickdesk-extension` folder in VS Code.
2. Install and sign in to the **GitHub Copilot** and **GitHub Copilot Chat** extensions.
3. Open `COPILOT_PROMPT.md` and copy the I-C-E-P-O-T prompt into Copilot Chat.
4. Ask Copilot to explain or improve one file at a time. Review its changes before accepting them.
5. After changes, return to `chrome://extensions` or `edge://extensions` and click the extension's **Reload** button.

## Notes

- The Notepad stores one note in the browser profile's extension storage. It is local to that browser profile and is not automatically synced between Chrome and Edge.
- The extension requests only the `storage` permission, used to persist the note.
- The extension popup closes when focus moves outside it. The note is saved as you type, so it will be available the next time you open the popup.

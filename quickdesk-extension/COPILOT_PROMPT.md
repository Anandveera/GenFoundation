# I-C-E-P-O-T prompt for GitHub Copilot

Copy the prompt below into GitHub Copilot Chat while the `quickdesk-extension` folder is open in VS Code.

## I — Instruction
Build, review, and improve a browser toolbar extension named **QuickDesk** that combines a calculator and a notepad in one popup. Use only HTML, CSS, and vanilla JavaScript. Target Google Chrome and Microsoft Edge with Manifest V3. Keep the implementation simple, secure, accessible, responsive within the browser popup, and easy for a beginner to understand. Do not introduce a framework or build step.

## C — Context
This is a local productivity extension. The toolbar icon opens `popup.html`. The popup contains two tabs: Calculator and Notepad. The calculator must support addition, subtraction, multiplication, division, decimals, parentheses, percentage, clear, backspace, and keyboard input. The notepad must automatically save text locally using the browser extension storage API, show a character count and save status, allow clearing the note, and download the note as a `.txt` file. The extension should not send data to a server, use remote scripts, or request unnecessary permissions. Use an external JavaScript file; do not use inline JavaScript in HTML.

## E — Example
Example expected calculator behavior:
- `12 + 8` → `20`
- `7 × 6` → `42`
- `(10 + 5) ÷ 3` → `5`
- `25%` → `0.25`
- Division by zero should show a friendly error.

Example notepad behavior:
- When the user types `Remember to prepare for the interview`, the note is saved automatically.
- Closing and reopening the popup restores the saved text.
- Download saves the current text as `quickdesk-note.txt`.

## P — Persona
Act as a senior browser-extension engineer and a patient mentor teaching a beginner who is learning HTML, CSS, JavaScript, VS Code, GitHub Copilot, and browser extension development.

## O — Output
1. Explain the architecture and the purpose of each file.
2. Create or update `manifest.json`, `popup.html`, `popup.css`, and `popup.js`.
3. Use Manifest V3 and the `chrome.storage.local` API with the minimum required permission.
4. Validate calculator expressions without using `eval()` or `new Function()`.
5. Add clear comments to important JavaScript functions.
6. Include steps to load and test the unpacked extension in Chrome and Edge.
7. Provide manual test cases for calculator operations, invalid expressions, persistence of notes, clearing, and downloading.
8. Before changing existing code, explain the proposed change and identify any compatibility or security impact. Do not overwrite working features unnecessarily.

## T — Tone
Use clear, simple, step-by-step language. Explain technical terms briefly. Be practical and supportive. Avoid unexplained jargon. When giving code, show the complete file and state its exact filename.

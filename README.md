# Opencode Spellcheck Plugin

## Overview
This plugin for Opencode automatically spell-checks and corrects typos in user prompts before they are sent to the LLM (Large Language Model). It is designed to be robust, easy to install, and compatible with Bun and Node.js environments.

## Features
- Intercepts prompts using the `chat.params` hook.
- Uses the system `aspell` tool for spell checking and autocorrection.
- Selects the best suggestion for each misspelled word using a similarity algorithm.
- Preserves capitalization and avoids over-correction.
- Designed for easy integration with Opencode's plugin system.

## How It Works
1. The plugin listens for the `chat.params` event.
2. When a prompt is received, it is piped to `aspell` for spell checking.
3. For each misspelled word, the plugin selects the best suggestion based on character similarity.
4. The corrected prompt replaces the original and is sent to the LLM.

## Requirements
- Opencode platform (with plugin support)
- Bun or Node.js runtime
- System installation of `aspell` (`apt install aspell` on Debian/Ubuntu)

## Installation
1. Copy `opencode-spellcheck-plugin.js` to your Opencode plugins directory (e.g., `/root/.config/opencode/plugins/`).
2. Place `opencode-spellcheck-plugin.js` in your Opencode plugin directory:
   - For project-specific plugins: `.opencode/plugin/opencode-spellcheck-plugin.js`
   - For global plugins: `~/.config/opencode/plugin/opencode-spellcheck-plugin.js`
   Opencode will automatically load plugins from these locations; no manual registration in a config file is required.
3. Ensure `aspell` is installed and available in your system PATH.

## Usage
- The plugin will automatically correct typos in any prompt sent to the LLM via Opencode.
- No manual intervention is required; all corrections are handled before the prompt reaches the model.

## Example
**Input Prompt:**
```
Ths is a smple prmt with erors.
```
**Corrected Output:**
```
This is a sample prompt with errors.
```

## Code Walkthrough
- The plugin exports an async function as required by Opencode.
- The `chat.params` hook receives the prompt, runs aspell, parses suggestions, and replaces words as needed.
- Capitalization is preserved, and only reasonable corrections are applied.
- The code is commented for clarity and maintainability.

## Troubleshooting
- If corrections are not applied, ensure `aspell` is installed and accessible.
- For debugging, uncomment the `console.log` line in the plugin to see corrections made.
- If Bun or Node.js cannot run the plugin, check for compatibility issues or missing dependencies.

## License
MIT

## Author
Laelia Succubus

---
For questions, improvements, or bug reports, please open an issue or pull request on the GitHub repository (once published).

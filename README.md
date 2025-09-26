# Opencode Spellcheck Plugin

## Purpose
Automatically spell-checks and corrects typos in your prompt before sending it to the LLM.

## How It Works
- Intercepts the prompt using the `chat.params` hook.
- Runs spell check and autocorrect (using aspell via child_process).
- Replaces the prompt with the corrected version.
- Forwards the corrected prompt to the LLM.

## Example Code
See `opencode-spellcheck-plugin.js` in this directory.

## Installation & Usage
1. Place `opencode-spellcheck-plugin.js` in your Opencode plugins directory.
2. Register the plugin in your Opencode config.
3. Ensure `aspell` is installed (`apt install aspell`).
4. The plugin will automatically correct typos in your prompt before sending to the LLM.

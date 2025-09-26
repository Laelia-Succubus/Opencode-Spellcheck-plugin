import { execSync } from "child_process";

function preserveCase(original, suggestion) {
  if (original[0] === original[0].toUpperCase()) {
    return suggestion[0].toUpperCase() + suggestion.slice(1);
  }
  return suggestion;
}

function similarity(a, b) {
  // Simple similarity: fraction of matching chars
  let matches = 0;
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i].toLowerCase() === b[i].toLowerCase()) matches++;
  }
  return matches / Math.max(a.length, b.length);
}

export const SpellcheckPlugin = async ({ app, client, $ }) => {
  return {
    "chat.params": async (input, output) => {
      try {
        const originalPrompt = output.prompt || input.prompt;
        const aspellOutput = execSync(`echo "${originalPrompt}" | aspell --lang=en --pipe`, { encoding: "utf8" });
        let correctedPrompt = originalPrompt;
        aspellOutput.split('\n').forEach(line => {
          if (line.startsWith('&')) {
            const parts = line.split(' ');
            const misspelled = parts[1];
            const suggestions = line.split(':')[1]?.split(',').map(s => s.trim()).filter(Boolean);
            let bestSuggestion = suggestions[0];
            let bestScore = 0;
            // Find the suggestion most similar to the original word
            for (const suggestion of suggestions) {
              const score = similarity(misspelled, suggestion);
              if (score > bestScore) {
                bestScore = score;
                bestSuggestion = suggestion;
              }
            }
            // Only replace if suggestion is reasonably similar and not empty
            if (bestSuggestion && bestScore > 0.5) {
              const fixed = preserveCase(misspelled, bestSuggestion);
              const regex = new RegExp(`\\b${misspelled}\\b`, 'g');
              correctedPrompt = correctedPrompt.replace(regex, fixed);
              // Optional: log correction
              // console.log(`Corrected '${misspelled}' to '${fixed}'`);
            }
          }
        });
        output.prompt = correctedPrompt;
      } catch (err) {
        output.prompt = output.prompt || input.prompt;
      }
    }
  };
};

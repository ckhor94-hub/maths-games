let lastLine: string | undefined;

export function pickBossDialogue(lines: readonly string[]): string {
  const candidates = lines.filter((line) => line !== lastLine);
  const line = candidates[Math.floor(Math.random() * candidates.length)] ?? lines[0];
  lastLine = line;
  return line;
}

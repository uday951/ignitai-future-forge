import React from "react";

/*
 * Minimal renderer for the journal's Markdown subset:
 * ### headings, paragraphs, "- " and "1. " lists, "> " quotes, **bold**, *italic* and `code`.
 * Output is React elements, so no HTML string is ever injected.
 */

function inline(text: string, keyPrefix: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).filter(Boolean);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={key}>{part.slice(2, -2)}</strong>;
    if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) return <em key={key}>{part.slice(1, -1)}</em>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={key}>{part.slice(1, -1)}</code>;
    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

export function renderMarkdown(source: string): React.ReactNode[] {
  return source
    .trim()
    .split(/\n\s*\n/)
    .map((raw, idx) => {
      const block = raw.trim();
      const key = `b${idx}`;
      if (block.startsWith("### ")) return <h2 key={key}>{inline(block.slice(4), key)}</h2>;
      if (block.startsWith("> ")) return <blockquote key={key}>{inline(block.replace(/^>\s?/gm, ""), key)}</blockquote>;

      const lines = block.split("\n").map((l) => l.trim());
      if (lines.every((l) => /^\d+\.\s/.test(l))) {
        return (
          <ol key={key}>
            {lines.map((l, i) => (
              <li key={i}>{inline(l.replace(/^\d+\.\s+/, ""), `${key}-${i}`)}</li>
            ))}
          </ol>
        );
      }
      if (lines.every((l) => l.startsWith("- "))) {
        return (
          <ul key={key}>
            {lines.map((l, i) => (
              <li key={i}>{inline(l.slice(2), `${key}-${i}`)}</li>
            ))}
          </ul>
        );
      }
      return <p key={key}>{inline(lines.join(" "), key)}</p>;
    });
}

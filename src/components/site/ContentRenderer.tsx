import { Fragment } from "react";

function inline(text: string) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i}>{part}</strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

export function ContentRenderer({ content }: { content: string }) {
  const blocks = content.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);

  return (
    <div className="prose-content">
      {blocks.map((block, i) => {
        const listLines = block.split("\n").filter((l) => l.trim().startsWith("- "));
        if (listLines.length === block.split("\n").filter((l) => l.trim()).length && listLines.length > 0) {
          return (
            <ul key={i}>
              {listLines.map((line, j) => (
                <li key={j}>{inline(line.trim().replace(/^- /, ""))}</li>
              ))}
            </ul>
          );
        }

        const headingMatch = block.match(/^(\*\*[^*]+\*\*)\s*(.*)$/s);
        if (headingMatch && headingMatch[2]) {
          return (
            <div key={i}>
              <h3>{inline(headingMatch[1].replace(/\*\*/g, ""))}</h3>
              <p>{inline(headingMatch[2])}</p>
            </div>
          );
        }

        const numberedHeading = block.match(/^(\*\*\d+\.[^*]+\*\*)\s*(.*)$/s);
        if (numberedHeading) {
          return (
            <div key={i}>
              <h3>{inline(numberedHeading[1].replace(/\*\*/g, ""))}</h3>
              <p>{inline(numberedHeading[2])}</p>
            </div>
          );
        }

        return <p key={i}>{inline(block)}</p>;
      })}
    </div>
  );
}

import React from "react";

/**
 * Minimal, safe markdown renderer for migrated article bodies.
 * Handles the subset present in the archive: headings, bold/italic, links,
 * unordered/ordered lists, blockquotes, horizontal rules, and paragraphs.
 * No raw HTML is rendered (content is trusted but we keep it simple & safe).
 */

function inline(text: string, keyBase: string): React.ReactNode[] {
  // order: links, bold, italic, code
  const nodes: React.ReactNode[] = [];
  let rest = text;
  let k = 0;
  const push = (n: React.ReactNode) => nodes.push(<React.Fragment key={`${keyBase}-${k++}`}>{n}</React.Fragment>);

  const pattern = /(\[([^\]]+)\]\(([^)]+)\))|(\*\*([^*]+)\*\*)|(\*([^*]+)\*)|(`([^`]+)`)/;
  while (rest.length) {
    const m = rest.match(pattern);
    if (!m) {
      push(rest);
      break;
    }
    const idx = m.index ?? 0;
    if (idx > 0) push(rest.slice(0, idx));
    if (m[1]) {
      push(
        <a href={m[3]} className="underline decoration-line underline-offset-4 hover:text-accent" target={m[3]!.startsWith("http") ? "_blank" : undefined} rel={m[3]!.startsWith("http") ? "noopener noreferrer" : undefined}>
          {m[2]}
        </a>
      );
    } else if (m[4]) {
      push(<strong>{m[5]}</strong>);
    } else if (m[6]) {
      push(<em>{m[7]}</em>);
    } else if (m[8]) {
      push(<code className="rounded-sm bg-graphite/10 px-1 py-0.5 font-mono text-[0.9em] dark:bg-paper/10">{m[9]}</code>);
    }
    rest = rest.slice(idx + m[0].length);
  }
  return nodes;
}

export function renderMarkdown(blocks: string[]): React.ReactNode {
  const out: React.ReactNode[] = [];
  let key = 0;

  for (const block of blocks) {
    const text = block.trim();
    if (!text) continue;

    // horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(text)) {
      out.push(<hr key={key++} className="my-10 border-line" />);
      continue;
    }
    // headings
    const h = text.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      const level = h[1]!.length;
      const content = inline(h[2]!, `h${key}`);
      const Tag = (`h${Math.min(level + 1, 6)}`) as keyof JSX.IntrinsicElements; // demote: article H1 lives in page
      const cls =
        level <= 1
          ? "mt-12 font-display text-3xl font-bold tracking-tight md:text-4xl"
          : level === 2
            ? "mt-12 font-display text-2xl font-bold tracking-tight md:text-3xl"
            : "mt-8 font-display text-xl font-bold tracking-tight";
      out.push(
        <Tag key={key++} className={cls}>
          {content}
        </Tag>
      );
      continue;
    }
    // blockquote
    if (text.startsWith(">")) {
      out.push(
        <blockquote key={key++} className="my-6 border-l-2 border-accent pl-5 text-lg italic text-current/90">
          {inline(text.replace(/^>\s?/gm, " "), `q${key}`)}
        </blockquote>
      );
      continue;
    }
    // lists (single block, lines start with -/* or 1.)
    const lines = text.split("\n").map((l) => l.trim());
    const isUl = lines.every((l) => /^[-*]\s+/.test(l));
    const isOl = lines.every((l) => /^\d+[.)]\s+/.test(l));
    if (isUl || isOl) {
      const items = lines.map((l) => l.replace(/^([-*]|\d+[.)])\s+/, ""));
      const ListTag = isUl ? "ul" : "ol";
      out.push(
        <ListTag key={key++} className={`my-6 space-y-2 pl-6 ${isUl ? "list-disc" : "list-decimal"}`}>
          {items.map((it, i) => (
            <li key={i} className="leading-relaxed">
              {inline(it, `li${key}-${i}`)}
            </li>
          ))}
        </ListTag>
      );
      continue;
    }
    // paragraph
    out.push(
      <p key={key++} className="my-5 leading-relaxed text-current/85">
        {inline(text.replace(/\n/g, " "), `p${key}`)}
      </p>
    );
  }
  return out;
}

import type { ReactNode } from 'react';

interface SkillMdRendererProps {
  content: string;
  onHeadings?: (headings: { id: string; text: string; level: number }[]) => void;
}

function slugify(text: string, index: number) {
  return `heading-${index}-${text.replace(/\s+/g, '-').slice(0, 24)}`;
}

export function extractHeadings(content: string) {
  const headings: { id: string; text: string; level: number }[] = [];
  content.split('\n').forEach((line, i) => {
    const m = line.match(/^(#{1,3})\s+(.+)$/);
    if (m) {
      headings.push({
        id: slugify(m[2], i),
        text: m[2],
        level: m[1].length,
      });
    }
  });
  return headings;
}

export default function SkillMdRenderer({ content }: SkillMdRendererProps) {
  const lines = content.split('\n');
  const elements: ReactNode[] = [];
  let listItems: string[] = [];
  let inCode = false;
  let codeLines: string[] = [];
  let headingIndex = 0;

  const flushList = () => {
    if (listItems.length === 0) return;
    elements.push(
      <ul key={`ul-${elements.length}`} className="skill-md-list">
        {listItems.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>,
    );
    listItems = [];
  };

  const flushCode = () => {
    if (codeLines.length === 0) return;
    elements.push(
      <pre key={`code-${elements.length}`} className="skill-md-code">
        <code>{codeLines.join('\n')}</code>
      </pre>,
    );
    codeLines = [];
  };

  lines.forEach((line, lineIdx) => {
    if (line.trim().startsWith('```')) {
      flushList();
      if (inCode) {
        flushCode();
        inCode = false;
      } else {
        inCode = true;
      }
      return;
    }

    if (inCode) {
      codeLines.push(line);
      return;
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      flushList();
      const level = heading[1].length;
      const text = heading[2];
      const id = slugify(text, headingIndex++);
      const Tag = (`h${level}` as 'h1' | 'h2' | 'h3');
      elements.push(
        <Tag key={`h-${lineIdx}`} id={id} className={`skill-md-h${level}`}>
          {text}
        </Tag>,
      );
      return;
    }

    if (/^[-*]\s+/.test(line.trim())) {
      listItems.push(line.trim().replace(/^[-*]\s+/, ''));
      return;
    }

    if (/^\d+\.\s+/.test(line.trim())) {
      flushList();
      elements.push(
        <p key={`ol-${lineIdx}`} className="skill-md-ordered">
          {line.trim()}
        </p>,
      );
      return;
    }

    if (line.trim() === '') {
      flushList();
      return;
    }

    flushList();
    elements.push(
      <p key={`p-${lineIdx}`} className="skill-md-p">
        {line}
      </p>,
    );
  });

  flushList();
  flushCode();

  return <article className="skill-md-prose">{elements}</article>;
}

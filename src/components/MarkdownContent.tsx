import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface MarkdownContentProps {
  content: string;
}

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div className="my-4 overflow-hidden rounded-lg border hairline bg-[#0B0D10]">
      <div className="flex items-center justify-between border-b hairline px-3.5 py-2 text-xs text-[#A9ACB2]">
        <span className="font-mono lowercase">{language || 'code'}</span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Copied code block' : 'Copy code block'}
          className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs text-[#EAE5D9] transition-colors hover:bg-[#1C2028] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A054] whitespace-nowrap shrink-0"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-[#6BBF8E]" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-[#EAE5D9]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

/**
 * Renders inline bold, italic, and inline code safely using React nodes.
 */
function renderInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={keyIdx++} className="font-semibold text-[#EAE5D9]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={keyIdx++}
          className="rounded bg-[#1C2028] px-1.5 py-0.5 font-mono text-[0.88em] text-[#EAE5D9]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={keyIdx++} className="italic text-[#EAE5D9]/90">
          {token.slice(1, -1)}
        </em>
      );
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

/**
 * Safe, zero-innerHTML markdown renderer tailored for Solomon responses.
 */
export function MarkdownContent({ content }: MarkdownContentProps) {
  const blocks: Array<{ type: 'code'; language: string; code: string } | { type: 'text'; text: string }> = [];
  const fenceRegex = /```([a-zA-Z0-9_+-]*)\n?([\s\S]*?)```/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = fenceRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      blocks.push({ type: 'text', text: content.slice(lastIndex, match.index) });
    }
    blocks.push({
      type: 'code',
      language: match[1] || 'text',
      code: match[2].replace(/\n$/, ''),
    });
    lastIndex = fenceRegex.lastIndex;
  }
  if (lastIndex < content.length) {
    blocks.push({ type: 'text', text: content.slice(lastIndex) });
  }

  return (
    <div className="space-y-3 text-[15px] leading-[1.68] text-[#EAE5D9]/92">
      {blocks.map((block, bIdx) => {
        if (block.type === 'code') {
          return <CodeBlock key={bIdx} language={block.language} code={block.code} />;
        }

        const lines = block.text.split('\n');
        const nodes: React.ReactNode[] = [];
        let listBuffer: string[] = [];
        let orderedBuffer: string[] = [];

        const flushLists = (keyPrefix: string) => {
          if (listBuffer.length > 0) {
            nodes.push(
              <ul key={`${keyPrefix}-ul`} className="ml-5 list-disc space-y-1.5 text-[#EAE5D9]/88 marker:text-[#C8A054]">
                {listBuffer.map((item, i) => (
                  <li key={i}>{renderInline(item)}</li>
                ))}
              </ul>
            );
            listBuffer = [];
          }
          if (orderedBuffer.length > 0) {
            nodes.push(
              <ol key={`${keyPrefix}-ol`} className="ml-5 list-decimal space-y-1.5 text-[#EAE5D9]/88 marker:text-[#C8A054]">
                {orderedBuffer.map((item, i) => (
                  <li key={i}>{renderInline(item)}</li>
                ))}
              </ol>
            );
            orderedBuffer = [];
          }
        };

        lines.forEach((rawLine, lIdx) => {
          const line = rawLine.trim();
          if (!line) {
            flushLists(`${bIdx}-${lIdx}`);
            return;
          }
          if (/^---+$/.test(line)) {
            flushLists(`${bIdx}-${lIdx}`);
            nodes.push(<hr key={`${bIdx}-${lIdx}-hr`} className="my-4 border-t hairline" />);
            return;
          }
          const headingMatch = /^(#{1,3})\s+(.*)$/.exec(line);
          if (headingMatch) {
            flushLists(`${bIdx}-${lIdx}`);
            const level = headingMatch[1].length;
            if (level === 1) {
              nodes.push(
                <h2 key={`${bIdx}-${lIdx}`} className="font-display-serif pt-2 text-2xl font-semibold text-[#EAE5D9]">
                  {renderInline(headingMatch[2])}
                </h2>
              );
            } else if (level === 2) {
              nodes.push(
                <h3 key={`${bIdx}-${lIdx}`} className="font-display-serif pt-2 text-xl font-semibold text-[#EAE5D9]">
                  {renderInline(headingMatch[2])}
                </h3>
              );
            } else {
              nodes.push(
                <h4 key={`${bIdx}-${lIdx}`} className="pt-1 text-sm font-semibold text-[#C8A054]">
                  {renderInline(headingMatch[2])}
                </h4>
              );
            }
            return;
          }
          const bulletMatch = /^[-*]\s+(.*)$/.exec(line);
          if (bulletMatch) {
            if (orderedBuffer.length > 0) flushLists(`${bIdx}-${lIdx}`);
            listBuffer.push(bulletMatch[1]);
            return;
          }
          const ordMatch = /^\d+\.\s+(.*)$/.exec(line);
          if (ordMatch) {
            if (listBuffer.length > 0) flushLists(`${bIdx}-${lIdx}`);
            orderedBuffer.push(ordMatch[1]);
            return;
          }
          if (line.startsWith('> ')) {
            flushLists(`${bIdx}-${lIdx}`);
            nodes.push(
              <blockquote
                key={`${bIdx}-${lIdx}`}
                className="rounded-md border hairline bg-[#16191F] px-4 py-2.5 text-sm italic text-[#A9ACB2]"
              >
                {renderInline(line.slice(2))}
              </blockquote>
            );
            return;
          }

          flushLists(`${bIdx}-${lIdx}`);
          nodes.push(
            <p key={`${bIdx}-${lIdx}`} className="max-w-[70ch]">
              {renderInline(line)}
            </p>
          );
        });

        flushLists(`${bIdx}-end`);
        return <React.Fragment key={bIdx}>{nodes}</React.Fragment>;
      })}
    </div>
  );
}

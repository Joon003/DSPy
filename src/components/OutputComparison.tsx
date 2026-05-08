import { useState } from "react";
import { cn } from "@/lib/utils";

interface OutputComparisonProps {
  beforeOutput: string;
  afterOutput: string;
}

type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  if (parts.length === 1) {
    return text.replace(/\*\*/g, "");
  }

  return parts.map((part, index) => {
    const boldMatch = part.match(/^\*\*(.+)\*\*$/);
    if (boldMatch) {
      return (
        <strong key={`bold-${index}`} className="font-semibold text-foreground">
          {boldMatch[1]}
        </strong>
      );
    }

    return <span key={`text-${index}`}>{part.replace(/\*\*/g, "")}</span>;
  });
}

function parseContentBlocks(content: string): ContentBlock[] {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: ContentBlock[] = [];
  let paragraphBuffer: string[] = [];
  let listBuffer: string[] = [];

  const flushParagraph = () => {
    if (paragraphBuffer.length > 0) {
      blocks.push({
        type: "paragraph",
        text: paragraphBuffer.join(" ").trim(),
      });
      paragraphBuffer = [];
    }
  };

  const flushList = () => {
    if (listBuffer.length > 0) {
      blocks.push({ type: "list", items: [...listBuffer] });
      listBuffer = [];
    }
  };

  for (const line of lines) {
    const trimmedLine = line.trim();

    if (!trimmedLine) {
      flushParagraph();
      flushList();
      continue;
    }

    const listMatch = trimmedLine.match(/^(?:[-*•])\s+(.+)$/);
    if (listMatch) {
      flushParagraph();
      listBuffer.push(listMatch[1]);
      continue;
    }

    flushList();
    paragraphBuffer.push(trimmedLine);
  }

  flushParagraph();
  flushList();

  return blocks;
}

function FormattedOutput({ content }: { content: string }) {
  const blocks = parseContentBlocks(content);

  if (blocks.length === 0) {
    return <p className="text-sm text-muted-foreground">No output generated yet.</p>;
  }

  return (
    <div className="space-y-5 text-[17px] leading-8 text-foreground">
      {blocks.map((block, index) => {
        if (block.type === "list") {
          return (
            <ul key={`list-${index}`} className="space-y-3 pl-6 list-disc marker:text-primary/80">
              {block.items.map((item, itemIndex) => (
                <li key={`item-${index}-${itemIndex}`} className="text-foreground/90">
                  {renderInlineBold(item)}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={`paragraph-${index}`} className="text-foreground/90">
            {renderInlineBold(block.text)}
          </p>
        );
      })}
    </div>
  );
}

export function OutputComparison({ beforeOutput, afterOutput }: OutputComparisonProps) {
  const [activeView, setActiveView] = useState<"before" | "after">("after");
  const activeOutput = activeView === "before" ? beforeOutput : afterOutput;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Generated Output</h3>
        <div className="inline-flex rounded-lg border border-border bg-muted p-1">
          <button
            onClick={() => setActiveView("before")}
            className={cn(
              "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
              activeView === "before"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Before
          </button>
          <button
            onClick={() => setActiveView("after")}
            className={cn(
              "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
              activeView === "after"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            After Optimization
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-border/80 bg-gradient-to-b from-card to-card/70 p-6 shadow-sm sm:p-8">
        <div className="mb-4 inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium tracking-wide text-primary">
          Polished Preview
        </div>
        <div className="rounded-xl border border-border/60 bg-background/60 p-5 sm:p-7">
          <FormattedOutput content={activeOutput} />
        </div>
      </div>
    </div>
  );
}

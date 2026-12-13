"use client";

import { useEffect } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

// TradingView's Technical Analysis, in its web-component form (the iframe
// `embed-widget-technical-analysis.js` is now the legacy version and refuses
// many symbols). One ES module defines <tv-technical-analysis>; the element
// draws itself in its own shadow DOM.

const SCRIPT_SRC =
  "https://widgets.tradingview-widget.com/w/en/tv-technical-analysis.js";

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "tv-technical-analysis": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & { symbol?: string; theme?: "light" | "dark" };
    }
  }
}

// Load the module once per page, however many panels mount
function ensureScript() {
  if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
  const script = document.createElement("script");
  script.type = "module";
  script.src = SCRIPT_SRC;
  document.head.appendChild(script);
}

interface TechnicalAnalysisWidgetProps {
  // TradingView symbol, ideally exchange-qualified: "NASDAQ:AAPL"
  symbol: string;
  minHeight?: number;
  className?: string;
}

export default function TechnicalAnalysisWidget({
  symbol,
  minHeight = 400,
  className,
}: TechnicalAnalysisWidgetProps) {
  const { resolvedTheme } = useTheme();
  const mode = resolvedTheme === "dark" ? "dark" : "light";

  useEffect(ensureScript, []);

  return (
    <section
      className={cn(
        "tradingview-widget-container flex w-full flex-col border border-rule-strong bg-paper-raised/70 backdrop-blur-[2px]",
        className,
      )}
      style={{ minHeight }}
    >
      {/* Keyed so a change of light or symbol remounts on the new plate */}
      <tv-technical-analysis
        key={`${symbol}-${mode}`}
        symbol={symbol}
        theme={mode}
        style={{ display: "block", width: "100%" }}
      />
    </section>
  );
}

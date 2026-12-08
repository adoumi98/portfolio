"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { DiagramNode } from "@/content/types";
import { ToolIcon } from "./ToolIcon";

/**
 * A compact left-to-right architecture flow. On small screens it reads top to bottom.
 * A single signal travels along each connector once the diagram enters the viewport.
 */
export function ArchitectureFlow({ nodes, label }: { nodes: DiagramNode[]; label: string }) {
  const reduce = useReducedMotion();
  return (
    <figure aria-label={label}>
      <ol className="flex flex-col items-stretch md:flex-row md:items-center">
        {nodes.map((node, i) => (
          <li key={node.label} className="flex flex-col items-stretch md:flex-1 md:flex-row md:items-center">
            <div className="flex items-baseline justify-between gap-3 rounded-lg border border-line bg-white/5 px-3.5 py-2 md:block md:min-w-0 md:py-3 md:flex-1">
              <div className="flex min-w-0 items-center gap-2">
                <ToolIcon label={node.label} />
                <p className="truncate text-sm font-medium text-ink">{node.label}</p>
              </div>
              {node.detail ? <p className="truncate font-mono text-[11px] text-muted md:mt-1">{node.detail}</p> : null}
            </div>
            {i < nodes.length - 1 ? (
              <div aria-hidden="true" className="relative mx-auto h-3 w-px overflow-hidden bg-line md:mx-0 md:h-px md:w-6 md:flex-none lg:w-8">
                {!reduce && (
                  <motion.span
                    className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 rounded-full bg-accent md:left-0 md:top-1/2 md:-translate-y-1/2 md:translate-x-0"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: [0, 1, 1, 0] }}
                    viewport={{ once: false, margin: "-20% 0px" }}
                    transition={{ duration: 1.4, delay: 0.25 * i, repeat: Infinity, repeatDelay: 2.4 }}
                  />
                )}
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </figure>
  );
}

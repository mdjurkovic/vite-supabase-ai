import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useState } from "react";

export function ListSection({ title, items, variant = "default" }: any) {
  // Track which item index is currently open
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="space-y-4 mt-8">
      <h2 className="text-xl font-bold tracking-tight">{title}</h2>

      <TooltipProvider delayDuration={0}>
        <div className="flex flex-wrap gap-2">
          {items.map((item: any, i: number) => (
            <Tooltip
              key={i}
              // FORCE the tooltip open if its index matches our state
              open={openIndex === i}
              onOpenChange={(open) => {
                if (!open) setOpenIndex(null);
              }}
            >
              <TooltipTrigger asChild>
                <Badge
                  variant={variant}
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className={`
                    // Layout
                    w-full sm:w-auto
                    // Sizing: Increased to py-5 for a "Chunky Slab" feel
                    py-5 px-8 text-xl font-bold
                    // Visuals: Stronger rounding and thicker borders to match the size
                    rounded-[24px] border-[3px] justify-center
                    // Interaction
                    transition-all active:scale-[0.97] cursor-pointer
                  `}
                >
                  {item.name}
                  <span className="ml-4 opacity-50 text-xs font-black uppercase tracking-widest">
                    {item.category}
                  </span>
                </Badge>
              </TooltipTrigger>

              <TooltipContent
                side="top"
                // This prevents the tooltip from closing when you tap inside it
                onPointerDownOutside={(e) => {
                  if (openIndex === i) e.preventDefault();
                }}
                className="max-w-[200px] bg-slate-900 text-white p-3 shadow-xl border-none"
              >
                <p className="text-xs leading-relaxed">{item.reason}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
    </section>
  );
}

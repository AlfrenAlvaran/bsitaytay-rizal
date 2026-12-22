import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { InstructionItem } from "@/constants/services";

type Props = InstructionItem & {
  isLast?: boolean;
};

const InstructionStep = ({ step, title, description, isLast }: Props) => {
  return (
    <div className="group flex h-full gap-4 lg:flex-col lg:gap-5">
      {/* Number and connector: vertical on mobile, horizontal on desktop */}
      <div className="flex flex-col items-center lg:flex-row">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#D4A017]/40 bg-slate-900 text-sm font-semibold tabular-nums text-[#E5B93C] ring-4 ring-slate-950 transition-colors group-hover:border-[#D4A017] group-hover:bg-[#D4A017] group-hover:text-slate-950">
          {step}
        </div>
        {!isLast && (
          <span
            aria-hidden="true"
            className="w-px flex-1 bg-gradient-to-b from-[#D4A017]/50 to-white/10 lg:-mr-4 lg:h-px lg:w-auto lg:bg-gradient-to-r"
          />
        )}
      </div>

      <Card className="mb-4 flex-1 gap-2 rounded-xl border-white/10 bg-white/[0.04] px-5 py-5 shadow-none transition-colors group-hover:border-white/20 group-hover:bg-white/[0.07] lg:mb-0">
        <CardTitle className="text-base leading-snug tracking-tight text-white">
          <h3>{title}</h3>
        </CardTitle>
        <CardDescription className="leading-relaxed text-slate-400">
          {description}
        </CardDescription>
      </Card>
    </div>
  );
};

export default InstructionStep;
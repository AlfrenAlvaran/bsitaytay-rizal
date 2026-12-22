import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";

import { ServiceCardProps } from "@/constants";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const ServiceCard = ({
  title,
  description,
  tag,
  fee,
  processing,
  icon: Icon,
}: ServiceCardProps) => {
  return (
    <Card className="group relative h-full gap-4 rounded-xl border-slate-200 shadow-xs transition-all duration-200 hover:border-slate-300 hover:shadow-md has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-[#B8860B]/60">
      <CardHeader>
        <div className="flex size-11 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors group-hover:border-slate-900 group-hover:bg-slate-900 group-hover:text-white">
          <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
        </div>

        {tag && (
          <CardAction>
            <Badge
              variant="outline"
              className="border-[#B8860B]/30 bg-[#B8860B]/10 text-[#8A6508]"
            >
              {tag}
            </Badge>
          </CardAction>
        )}
      </CardHeader>

      <CardContent className="space-y-2">
        <CardTitle className="text-base leading-snug tracking-tight text-slate-900">
          <h3>
            {/* The after: overlay makes the whole card clickable */}
            <Link
              href="/document"
              className="outline-none after:absolute after:inset-0"
            >
              {title}
            </Link>
          </h3>
        </CardTitle>
        <CardDescription className="leading-relaxed text-slate-600">
          {description}
        </CardDescription>
      </CardContent>

      <CardFooter className="mt-auto justify-between border-t border-slate-100 text-xs [.border-t]:pt-4">
        <dl className="flex items-center gap-4">
          <div>
            <dt className="sr-only">Fee</dt>
            <dd className="text-sm font-semibold text-slate-900">{fee}</dd>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <dt>
              <Clock className="size-3.5" aria-hidden="true" />
              <span className="sr-only">Processing time</span>
            </dt>
            <dd>{processing}</dd>
          </div>
        </dl>

        <ArrowUpRight
          className="size-4 text-slate-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B8860B]"
          aria-hidden="true"
        />
      </CardFooter>
    </Card>
  );
};

export default ServiceCard;
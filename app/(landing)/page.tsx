import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FilePlus } from "lucide-react";

import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { instructions, official_documents } from "@/constants/services";
import { cn } from "@/lib/utils";
import InstructionStep from "@/components/InstructionStep";

export const metadata: Metadata = {
  title: "San Isidro",
  description:
    "Official website of Barangay San Isidro, Province of Rizal. Request barangay certificates, clearances, and permits online.",
};

const Home = () => {
  return (
    <div>
      {/* Hero */}
      <Hero
        image="/assets/hero.png"
        minHeight="90vh"
        eyebrow="Republic of the Philippines · Province of Rizal"
        title={
          <>
            Barangay San Isidro
            <span className="mt-2 block text-3xl font-light text-slate-400 sm:text-4xl lg:text-5xl">
              Serving our community
            </span>
          </>
        }
        description="Transparent governance and efficient public service delivery for every resident of Barangay San Isidro."
        showScrollCue
        actions={
          <>
            <Link
              href="/document"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-white text-slate-900 hover:bg-[#B8860B] hover:text-white",
              )}
            >
              <FilePlus aria-hidden="true" />
              Request a Document
            </Link>

            <Link
              href="/services"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-slate-600 bg-transparent text-slate-200 hover:border-[#B8860B] hover:bg-[#B8860B]/10 hover:text-[#B8860B]",
              )}
            >
              View Services
              <ArrowRight aria-hidden="true" />
            </Link>
          </>
        }
      />

      {/* Services */}
      <section id="services" className="bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <Reveal className="mb-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-xl">
                <Badge
                  variant="outline"
                  className="mb-4 border-[#B8860B]/30 bg-white uppercase tracking-widest text-[#8A6508]"
                >
                  What we offer
                </Badge>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Barangay Documents
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Request certificates, clearances, and permits online. Faster
                  processing, less waiting in line.
                </p>
              </div>

              <Link
                href="/documents"
                className={buttonVariants({ variant: "outline" })}
              >
                View all documents
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Separator className="mb-10 bg-slate-200" />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {official_documents.slice(0, 6).map((service, i) => (
              <Reveal className="h-full" key={service.title} delay={i * 60}>
                <ServiceCard {...service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-slate-950 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <Reveal className="mb-14">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-xl">
                <Badge
                  variant="outline"
                  className="mb-4 border-[#D4A017]/30 bg-[#D4A017]/10 uppercase tracking-widest text-[#E5B93C]"
                >
                  Process
                </Badge>
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  How to request a certificate
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-400">
                  Five simple steps, from registration to pickup.
                </p>
              </div>

              <Link
                href="/document"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-white text-slate-900 hover:bg-[#D4A017] hover:text-slate-950",
                )}
              >
                Start your request
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <ol className="grid grid-cols-1 lg:grid-cols-5 lg:gap-4">
            {instructions.map((item, i) => (
              <li key={item.step}>
                <Reveal className="h-full" delay={i * 60}>
                  <InstructionStep
                    {...item}
                    isLast={i === instructions.length - 1}
                  />
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
};

export default Home;
import { type LucideIcon } from "lucide-react";

export type ChildProps = {
  children: React.ReactNode;
};

export type HeroProps = {
  minHeight?: string;
  image?: string;
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  maxWidth?: string;
  actions?: React.ReactNode;
  showScrollCue?: boolean;
  footer?: React.ReactNode;
  className?: string;
};


export type ServiceCardProps = {
  title: string;
  description: string;
  tag: string | null;
  fee: string;
  processing: string;
  category: string;
  icon: LucideIcon;
};
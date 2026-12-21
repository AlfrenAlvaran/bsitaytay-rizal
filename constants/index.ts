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

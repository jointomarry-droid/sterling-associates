import {
  Building2,
  Gavel,
  Heart,
  Home,
  Briefcase,
  Shield,
  Lightbulb,
  Landmark,
  Scale,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  building2: Building2,
  gavel: Gavel,
  heart: Heart,
  home: Home,
  briefcase: Briefcase,
  shield: Shield,
  lightbulb: Lightbulb,
  landmark: Landmark,
  scale: Scale,
};

export function PracticeAreaIcon({
  name,
  className = "h-6 w-6",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name] ?? Scale;
  return <Icon className={className} aria-hidden="true" />;
}

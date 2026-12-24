import {
  Building2,
  House,
  Landmark,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { PracticeIconName } from "@/data/practiceAreas";

type PracticeIconProps = {
  name: PracticeIconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
};

const iconMap = {
  building: Building2,
  scale: Scale,
  shield: ShieldCheck,
  users: Users,
  house: House,
  landmark: Landmark,
};

export default function PracticeIcon({
  name,
  size = 26,
  strokeWidth = 1.6,
  className,
}: PracticeIconProps) {
  const Icon = iconMap[name];
  return <Icon size={size} strokeWidth={strokeWidth} className={className} />;
}

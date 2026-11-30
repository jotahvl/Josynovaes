import type { LucideIcon } from "lucide-react";
import {
  AirVent,
  Award,
  Bath,
  BedDouble,
  BedSingle,
  Building2,
  Car,
  Coffee,
  Flame,
  Home,
  KeyRound,
  Lock,
  MapPin,
  Microwave,
  PawPrint,
  Refrigerator,
  ShieldCheck,
  Shirt,
  Sofa,
  Sparkles,
  Tv,
  Umbrella,
  UtensilsCrossed,
  Waves,
  Wifi,
  Wind,
  Zap,
} from "lucide-react";
import type { IconKey } from "@/data/properties";

const ICON_MAP: Record<IconKey, LucideIcon> = {
  wifi: Wifi,
  airVent: AirVent,
  wind: Wind,
  tv: Tv,
  utensils: UtensilsCrossed,
  car: Car,
  waves: Waves,
  umbrella: Umbrella,
  shield: ShieldCheck,
  sparkles: Sparkles,
  bedDouble: BedDouble,
  bedSingle: BedSingle,
  sofa: Sofa,
  bath: Bath,
  flame: Flame,
  shirt: Shirt,
  coffee: Coffee,
  refrigerator: Refrigerator,
  microwave: Microwave,
  lock: Lock,
  key: KeyRound,
  paw: PawPrint,
  home: Home,
  building: Building2,
  zap: Zap,
  award: Award,
  mapPin: MapPin,
};

interface AmenityIconProps {
  name: IconKey;
  className?: string;
}

/** Renderiza o icone Lucide correspondente a uma chave padronizada de comodidade. */
export function AmenityIcon({ name, className = "h-5 w-5" }: AmenityIconProps) {
  const Icon = ICON_MAP[name] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}

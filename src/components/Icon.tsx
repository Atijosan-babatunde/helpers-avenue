import {
  Accessibility, ArrowRight, ArrowUpRight, Bell, Building2, Calendar, Check, ChevronDown, ClipboardList, Compass,
  Ear, FileText, Gauge, Hand, Heart, Home, Image, Layers, Lock, Mail, MapPin, MessageCircle, Phone, Route,
  Scale, Search, Shield, ShieldCheck, SlidersHorizontal, SprayCan, Sprout, Stethoscope, Sun, Sparkles, User, Users, X,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  accessibility: Accessibility, arrow: ArrowRight, external: ArrowUpRight, bell: Bell, building: Building2,
  calendar: Calendar, check: Check, chevron: ChevronDown, clipboard: ClipboardList, compass: Compass, ear: Ear,
  file: FileText, gauge: Gauge, hand: Hand, heart: Heart, home: Home, image: Image, layers: Layers, lock: Lock,
  mail: Mail, pin: MapPin, message: MessageCircle, phone: Phone, route: Route, scale: Scale, search: Search,
  shield: Shield, shieldCheck: ShieldCheck, sliders: SlidersHorizontal, spray: SprayCan, sprout: Sprout,
  stethoscope: Stethoscope, sun: Sun, sparkles: Sparkles, user: User, users: Users, x: X,
};

export function Icon({ name, className = "size-5", strokeWidth = 1.8 }: { name: string; className?: string; strokeWidth?: number }) {
  const C = map[name] ?? Sparkles;
  return <C aria-hidden className={className} strokeWidth={strokeWidth} />;
}

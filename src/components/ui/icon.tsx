import {
  LayoutTemplate, Search, TrendingUp, BadgeCheck, Smartphone, ShoppingCart,
  ShieldCheck, PackageCheck, Rocket, AppWindow, Workflow, Globe, Lock, Bot,
  Clock, Wallet, ShoppingBag, Cable, Send, Download, Sparkles, Users,
  CreditCard, Brain, MessageSquare, PenLine, MousePointerClick, Zap, Megaphone,
  Building2, LayoutList, Handshake, SlidersHorizontal, Database, BarChart3, Eye,
  Table, Copy, LayoutDashboard, RefreshCw, CalendarCheck, PhoneOff, BellRing,
  Code2, Target, KeyRound, Heart,
  Radar, Landmark, Store, GraduationCap, Home, Stethoscope, Scale, Newspaper,
  Cog, MapPin, FileText, Boxes, type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  LayoutTemplate, Search, TrendingUp, BadgeCheck, Smartphone, ShoppingCart,
  ShieldCheck, PackageCheck, Rocket, AppWindow, Workflow, Globe, Lock, Bot,
  Clock, Wallet, ShoppingBag, Cable, Send, Download, Sparkles, Users,
  CreditCard, Brain, MessageSquare, PenLine, MousePointerClick, Zap, Megaphone,
  Building2, LayoutList, Handshake, SlidersHorizontal, Database, BarChart3, Eye,
  Table, Copy, LayoutDashboard, RefreshCw, CalendarCheck, PhoneOff, BellRing,
  Code2, Target, KeyRound, Heart,
  Radar, Landmark, Store, GraduationCap, Home, Stethoscope, Scale, Newspaper,
  Cog, MapPin, FileText, Boxes,
};

export function Icon({
  name,
  className,
  strokeWidth = 1.75,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = map[name] ?? Sparkles;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden />;
}

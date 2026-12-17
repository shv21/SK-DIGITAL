import {
  BarChart3,
  Building2,
  CalendarCheck,
  CalendarDays,
  FileText,
  Gauge,
  Gift,
  Globe,
  HeartHandshake,
  Mail,
  Megaphone,
  MessageSquare,
  MousePointerClick,
  Search,
  Send,
  Share2,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';

const ICON_MAP = {
  BarChart3,
  Building2,
  CalendarCheck,
  CalendarDays,
  FileText,
  Gauge,
  Gift,
  Globe,
  HeartHandshake,
  Mail,
  Megaphone,
  MessageSquare,
  MousePointerClick,
  Search,
  Send,
  Share2,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
};

export default function ServiceIcon({ name, className = 'h-6 w-6' }) {
  const IconComponent = ICON_MAP[name] || Globe;
  return <IconComponent className={className} aria-hidden="true" />;
}

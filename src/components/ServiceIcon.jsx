import {
  CalendarCheck,
  Globe,
  MousePointerClick,
  Search,
  Share2,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';

const ICON_MAP = {
  Globe,
  Smartphone,
  TrendingUp,
  Target,
  Search,
  Sparkles,
  Share2,
  MousePointerClick,
  CalendarCheck,
};

export default function ServiceIcon({ name, className = 'h-6 w-6' }) {
  const IconComponent = ICON_MAP[name] || Globe;
  return <IconComponent className={className} aria-hidden="true" />;
}

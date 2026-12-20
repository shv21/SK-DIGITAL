import {
  Activity,
  AppWindow,
  Award,
  BadgeCheck,
  BadgeDollarSign,
  BarChart3,
  Bell,
  BookOpen,
  Braces,
  BrainCircuit,
  Briefcase,
  Building2,
  CalendarCheck,
  CalendarDays,
  Cloud,
  Code2,
  CreditCard,
  Database,
  Facebook,
  FileSearch,
  FileText,
  Fingerprint,
  FlaskConical,
  Gauge,
  Gift,
  Globe,
  HandCoins,
  Handshake,
  Heart,
  HeartHandshake,
  HelpCircle,
  Inbox,
  Instagram,
  Layers,
  LayoutTemplate,
  Lightbulb,
  LineChart,
  Link2,
  Lock,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  MessageCircleQuestion,
  MessageSquare,
  MessagesSquare,
  Monitor,
  MousePointerClick,
  Palette,
  PenTool,
  PieChart,
  Repeat,
  Scale,
  Search,
  Send,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Video,
  Youtube,
  Zap,
} from 'lucide-react';

/**
 * Iconography and accent colour for each service hero.
 * The first icon becomes the large watermark; the rest are scattered as
 * faint supporting motifs so every service page feels related to its topic.
 */
const VISUALS = {
  'website-development': {
    accent: '#2563EB',
    icons: [Monitor, Code2, Globe, LayoutTemplate, Smartphone, Braces],
  },
  'app-development': {
    accent: '#2563EB',
    icons: [Smartphone, Layers, Database, Cloud, Fingerprint, AppWindow],
  },
  'digital-marketing': {
    accent: '#F59E0B',
    icons: [TrendingUp, Megaphone, Target, LineChart, MousePointerClick, Share2],
  },
  'performance-marketing': {
    accent: '#F59E0B',
    icons: [Target, Zap, MousePointerClick, BarChart3, TrendingUp, Gauge],
  },
  'seo-services': {
    accent: '#2563EB',
    icons: [Search, FileSearch, TrendingUp, Link2, Globe, BarChart3],
  },
  'geo-optimization': {
    accent: '#2563EB',
    icons: [Sparkles, MapPin, BrainCircuit, Search, Globe, TrendingUp],
  },
  'meta-ads': {
    accent: '#F59E0B',
    icons: [Facebook, Instagram, Share2, MousePointerClick, Target, Heart],
  },
  'google-ads': {
    accent: '#F59E0B',
    icons: [Search, MousePointerClick, BadgeDollarSign, BarChart3, Target, Zap],
  },
  'social-media-management': {
    accent: '#F59E0B',
    icons: [Instagram, Facebook, Youtube, Heart, MessageCircle, Share2],
  },
  'email-marketing': {
    accent: '#F59E0B',
    icons: [Mail, Inbox, Send, MousePointerClick, Bell, Repeat],
  },
  'content-marketing': {
    accent: '#F59E0B',
    icons: [FileText, PenTool, BookOpen, Video, Search, TrendingUp],
  },
  'analytics-and-reporting': {
    accent: '#2563EB',
    icons: [BarChart3, PieChart, LineChart, Activity, Gauge, TrendingUp],
  },
  'conversion-rate-optimization': {
    accent: '#F59E0B',
    icons: [Gauge, MousePointerClick, FlaskConical, TrendingUp, Target, BarChart3],
  },
  'google-grant': {
    accent: '#F59E0B',
    icons: [Megaphone, BadgeCheck, Search, HeartHandshake, Globe, TrendingUp],
  },
  'mms-sms-marketing': {
    accent: '#F59E0B',
    icons: [MessageSquare, Smartphone, Send, Bell, MessageCircle, MousePointerClick],
  },
  'direct-mail-marketing': {
    accent: '#F59E0B',
    icons: [Send, Mail, MapPin, Inbox, FileText, Users],
  },
  'major-giving': {
    accent: '#F59E0B',
    icons: [Gift, Award, HandCoins, HeartHandshake, TrendingUp, Users],
  },
  'mid-level-giving': {
    accent: '#F59E0B',
    icons: [HeartHandshake, Users, TrendingUp, Heart, HandCoins, Gift],
  },
  'corporate-giving': {
    accent: '#F59E0B',
    icons: [Building2, Handshake, Briefcase, Users, HeartHandshake, Award],
  },
  'monthly-giving': {
    accent: '#F59E0B',
    icons: [CalendarDays, Repeat, CreditCard, Heart, CalendarCheck, TrendingUp],
  },
  'page:about': {
    accent: '#2563EB',
    icons: [Users, HeartHandshake, Lightbulb, Code2, MessagesSquare, TrendingUp],
  },
  'page:portfolio': {
    accent: '#2563EB',
    icons: [LayoutTemplate, Monitor, Smartphone, Palette, Layers, Globe],
  },
  'page:insights': {
    accent: '#2563EB',
    icons: [FileText, PenTool, BookOpen, Lightbulb, Search, TrendingUp],
  },
  'page:faq': {
    accent: '#F59E0B',
    icons: [MessageCircleQuestion, MessagesSquare, BookOpen, Search, Sparkles, HelpCircle],
  },
  'page:legal': {
    accent: '#2563EB',
    icons: [ShieldCheck, FileText, Scale, Lock, Globe, Users],
  },
  all: {
    accent: '#2563EB',
    icons: [Globe, Code2, Smartphone, TrendingUp, Search, Megaphone],
  },
};

const SLOTS = [
  { top: '8%', right: '10%', size: 76, rotate: -12, opacity: 0.16 },
  { top: '24%', right: '40%', size: 44, rotate: 10, opacity: 0.12 },
  { top: '44%', right: '6%', size: 58, rotate: 6, opacity: 0.14 },
  { top: '60%', right: '32%', size: 50, rotate: -8, opacity: 0.12 },
  { top: '78%', right: '14%', size: 64, rotate: 12, opacity: 0.14 },
];

export default function ServiceHeroBackdrop({ slug, imageSrc }) {
  const visual = VISUALS[slug] || VISUALS.all;
  const Watermark = visual.icons[0];
  const icons = visual.icons.slice(1);

  if (imageSrc) {
    return (
      <div
        className="hero-backdrop pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <img
          src={imageSrc}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center brightness-90 saturate-110"
        />
        <div className="absolute inset-0 bg-[#0B1730]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1730] via-[#0B1730]/85 to-[#0B1730]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1730]/90 via-transparent to-[#0B1730]/30" />
        <div
          className="absolute right-[6%] top-1/2 h-[26rem] w-[26rem] -translate-y-1/2 rounded-full blur-[130px]"
          style={{ backgroundColor: visual.accent, opacity: 0.16 }}
        />
        <div
          className="absolute inset-y-0 right-0 w-[55%] opacity-40"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            maskImage: 'linear-gradient(to left, black, transparent)',
            WebkitMaskImage: 'linear-gradient(to left, black, transparent)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      className="hero-backdrop pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-y-0 right-0 w-[60%] opacity-70"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage: 'linear-gradient(to left, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to left, black, transparent)',
        }}
      />
      <div
        className="absolute right-[4%] top-1/2 h-[26rem] w-[26rem] -translate-y-1/2 rounded-full blur-[110px]"
        style={{ backgroundColor: visual.accent, opacity: 0.2 }}
      />
      <div className="absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-[#F59E0B]/10 blur-[100px]" />

      <div className="absolute right-[8%] top-1/2 hidden h-[22rem] w-[22rem] -translate-y-1/2 rounded-full border border-white/10 lg:block" />
      <div className="absolute right-[2%] top-1/2 hidden h-[32rem] w-[32rem] -translate-y-1/2 rounded-full border border-white/[0.06] lg:block" />

      <Watermark
        className="absolute right-[-8%] top-1/2 h-56 w-56 -translate-y-1/2 -rotate-12 opacity-[0.05] sm:right-[4%] sm:h-64 sm:w-64 lg:right-[12%] lg:h-80 lg:w-80 lg:opacity-[0.07]"
        strokeWidth={0.9}
        style={{ color: visual.accent }}
      />

      {icons.map((Icon, index) => {
        const slot = SLOTS[index];
        if (!slot) return null;
        return (
          <Icon
            key={`${slug}-${index}`}
            className="absolute hidden text-white lg:block"
            strokeWidth={1}
            style={{
              top: slot.top,
              right: slot.right,
              width: slot.size,
              height: slot.size,
              opacity: slot.opacity,
              transform: `rotate(${slot.rotate}deg)`,
            }}
          />
        );
      })}
    </div>
  );
}

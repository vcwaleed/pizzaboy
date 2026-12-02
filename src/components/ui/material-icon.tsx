import {
  ArrowLeft,
  ArrowRight,
  BadgePercent,
  Banknote,
  Check,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  Clock,
  Copy,
  CreditCard,
  Eye,
  EyeOff,
  Flame,
  Heart,
  Home,
  Info,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  ReceiptText,
  RotateCcw,
  Search,
  SearchX,
  ShoppingBag,
  Star,
  Tag,
  Timer,
  Trash2,
  Truck,
  User,
  UtensilsCrossed,
  WifiOff,
  X,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  home: Home,
  restaurant_menu: UtensilsCrossed,
  shopping_bag: ShoppingBag,
  receipt_long: ReceiptText,
  person: User,
  search: Search,
  location_on: MapPin,
  star: Star,
  favorite: Heart,
  add: Plus,
  remove: Minus,
  arrow_forward: ArrowRight,
  arrow_back: ArrowLeft,
  chevron_right: ChevronRight,
  expand_more: ChevronDown,
  timer: Timer,
  local_shipping: Truck,
  local_offer: Tag,
  badge_percent: BadgePercent,
  check_circle: CircleCheck,
  check: Check,
  close: X,
  error: CircleAlert,
  delete: Trash2,
  lock: Lock,
  mail: Mail,
  visibility: Eye,
  visibility_off: EyeOff,
  payments: Banknote,
  credit_card: CreditCard,
  call: Phone,
  schedule: Clock,
  info: Info,
  replay: RotateCcw,
  search_off: SearchX,
  wifi_off: WifiOff,
  logout: LogOut,
  content_copy: Copy,
  local_fire_department: Flame,
};

type MaterialIconProps = {
  name: string;
  className?: string;
  fill?: boolean;
};

/**
 * Icon rendered as inline SVG (Lucide) so it never depends on a webfont.
 * The `name` values keep the old Material Symbols naming used across the app.
 */
const sizeMap: Record<string, number> = {
  "text-xs": 12,
  "text-sm": 14,
  "text-base": 16,
  "text-lg": 18,
  "text-xl": 20,
  "text-2xl": 24,
  "text-3xl": 30,
  "text-4xl": 36,
  "text-5xl": 48,
};

function sizeFromClass(className?: string) {
  if (!className) return 24;
  const arbitrary = className.match(/text-\[(\d+)px\]/);
  if (arbitrary) return Number(arbitrary[1]);
  for (const [token, px] of Object.entries(sizeMap)) {
    if (className.split(/\s+/).includes(token)) return px;
  }
  return 24;
}

export function MaterialIcon({ name, className, fill }: MaterialIconProps) {
  const Icon = icons[name] ?? Info;
  const size = sizeFromClass(className);
  return (
    <Icon
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      fill={fill ? "currentColor" : "none"}
      strokeWidth={2}
    />
  );
}

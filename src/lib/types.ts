// ===== Core Domain Types for DiscoverMake =====

export type OrderStatus =
  | 'pending'
  | 'matched'
  | 'scoping'
  | 'in_progress'
  | 'review'
  | 'revision'
  | 'testing'
  | 'delivered'
  | 'completed';

export type SoftwareCategory =
  | 'web_app'
  | 'mobile_app'
  | 'api'
  | 'automation'
  | 'ai_tool'
  | 'chrome_extension'
  | 'landing_page'
  | 'dashboard'
  | 'ecommerce'
  | 'saas';

export type PricingTier = 'starter' | 'pro' | 'enterprise';

export type UrgencyLevel = 'standard' | 'rush' | 'lightning';

export interface SoftwareTemplate {
  id: string;
  name: string;
  description: string;
  category: SoftwareCategory;
  icon: string;
  basePrice: number;
  estimatedDays: number;
  features: string[];
  popular: boolean;
  tier: PricingTier;
  tags: string[];
  rating: number;
  ordersCompleted: number;
}

export interface Maker {
  id: string;
  name: string;
  avatar: string;
  title: string;
  rating: number;
  completedOrders: number;
  specialties: SoftwareCategory[];
  responseTime: string;
  bio: string;
  hourlyRate: number;
  available: boolean;
  topMaker: boolean;
  skills: string[];
  location: string;
  languages: string[];
  portfolio: PortfolioItem[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  category: SoftwareCategory;
  image: string;
  tags: string[];
}

export interface OrderItem {
  templateId: string;
  features: string[];
  customizations: string;
}

export interface Order {
  id: string;
  title: string;
  description: string;
  status: OrderStatus;
  category: SoftwareCategory;
  items: OrderItem[];
  makerId: string | null;
  buyerId: string;
  totalPrice: number;
  urgency: UrgencyLevel;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery: string;
  progress: number;
  milestones: Milestone[];
  messages: Message[];
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed';
  completedAt: string | null;
  order: number;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  type: 'text' | 'file' | 'system';
}

export interface CategoryInfo {
  id: SoftwareCategory;
  name: string;
  description: string;
  icon: string;
  color: string;
  count: number;
}

export interface OrderConfig {
  category: SoftwareCategory | null;
  template: SoftwareTemplate | null;
  features: string[];
  urgency: UrgencyLevel;
  description: string;
  budget: number;
  name: string;
  email: string;
}

export const ORDER_STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; icon: string; description: string }> = {
  pending: { label: 'Order Placed', color: 'bg-yellow-500', icon: '📋', description: 'Your order has been received' },
  matched: { label: 'Maker Matched', color: 'bg-blue-500', icon: '🤝', description: 'A maker has been assigned to your project' },
  scoping: { label: 'Scoping', color: 'bg-indigo-500', icon: '🔍', description: 'Your maker is defining the project scope' },
  in_progress: { label: 'Building', color: 'bg-purple-500', icon: '🔨', description: 'Your software is being built' },
  review: { label: 'In Review', color: 'bg-cyan-500', icon: '👀', description: 'Ready for your review' },
  revision: { label: 'Revisions', color: 'bg-orange-500', icon: '✏️', description: 'Making requested changes' },
  testing: { label: 'Testing', color: 'bg-teal-500', icon: '🧪', description: 'Running quality assurance tests' },
  delivered: { label: 'Delivered', color: 'bg-green-500', icon: '📦', description: 'Your software has been delivered' },
  completed: { label: 'Completed', color: 'bg-emerald-500', icon: '✅', description: 'Order complete!' },
};

export const CATEGORY_INFO: CategoryInfo[] = [
  { id: 'web_app', name: 'Web Application', description: 'Full-stack web apps with modern frameworks', icon: '🌐', color: 'from-blue-500 to-cyan-500', count: 1240 },
  { id: 'mobile_app', name: 'Mobile App', description: 'iOS & Android apps, cross-platform', icon: '📱', color: 'from-purple-500 to-pink-500', count: 890 },
  { id: 'api', name: 'API / Backend', description: 'REST APIs, GraphQL, microservices', icon: '⚡', color: 'from-yellow-500 to-orange-500', count: 2100 },
  { id: 'automation', name: 'Automation', description: 'Workflows, bots, scrapers, integrations', icon: '🤖', color: 'from-green-500 to-emerald-500', count: 3200 },
  { id: 'ai_tool', name: 'AI / ML Tool', description: 'AI-powered apps, chatbots, ML pipelines', icon: '🧠', color: 'from-violet-500 to-purple-500', count: 1800 },
  { id: 'chrome_extension', name: 'Browser Extension', description: 'Chrome, Firefox, Safari extensions', icon: '🧩', color: 'from-red-500 to-rose-500', count: 670 },
  { id: 'landing_page', name: 'Landing Page', description: 'High-converting marketing pages', icon: '🎯', color: 'from-pink-500 to-rose-500', count: 4500 },
  { id: 'dashboard', name: 'Dashboard', description: 'Admin panels, analytics, data visualization', icon: '📊', color: 'from-indigo-500 to-blue-500', count: 1560 },
  { id: 'ecommerce', name: 'E-Commerce', description: 'Online stores, payment systems, inventory', icon: '🛒', color: 'from-amber-500 to-yellow-500', count: 980 },
  { id: 'saas', name: 'SaaS Platform', description: 'Full SaaS with auth, billing, multi-tenancy', icon: '🚀', color: 'from-teal-500 to-cyan-500', count: 430 },
];

export const URGENCY_CONFIG: Record<UrgencyLevel, { label: string; multiplier: number; days: string; icon: string; description: string }> = {
  standard: { label: 'Standard', multiplier: 1, days: '5-10 days', icon: '📅', description: 'Regular delivery timeline' },
  rush: { label: 'Rush', multiplier: 1.5, days: '2-4 days', icon: '⚡', description: '50% faster delivery' },
  lightning: { label: 'Lightning', multiplier: 2.5, days: '24-48 hours', icon: '🔥', description: 'Fastest possible delivery' },
};

import { EnergyData, MarketSnapshot, PricingPlan } from '@/types';

export const oilPriceTrendData: EnergyData[] = [
  { date: '2025-08', value: 78.5 },
  { date: '2025-09', value: 82.3 },
  { date: '2025-10', value: 79.8 },
  { date: '2025-11', value: 84.2 },
  { date: '2025-12', value: 86.7 },
  { date: '2026-01', value: 85.1 },
  { date: '2026-02', value: 87.4 },
];

export const renewableCapacityData: EnergyData[] = [
  { date: '2020', value: 2799, label: 'Solar' },
  { date: '2021', value: 3050, label: 'Solar' },
  { date: '2022', value: 3380, label: 'Solar' },
  { date: '2023', value: 3720, label: 'Solar' },
  { date: '2024', value: 4150, label: 'Solar' },
  { date: '2025', value: 4680, label: 'Solar' },
  { date: '2020', value: 743, label: 'Wind' },
  { date: '2021', value: 837, label: 'Wind' },
  { date: '2022', value: 941, label: 'Wind' },
  { date: '2023', value: 1067, label: 'Wind' },
  { date: '2024', value: 1210, label: 'Wind' },
  { date: '2025', value: 1385, label: 'Wind' },
];

export const energyMixData = [
  { name: 'Renewable', value: 38, color: '#10b981' },
  { name: 'Natural Gas', value: 28, color: '#3b82f6' },
  { name: 'Coal', value: 18, color: '#6b7280' },
  { name: 'Nuclear', value: 10, color: '#8b5cf6' },
  { name: 'Oil', value: 6, color: '#f59e0b' },
];

export const marketSnapshots: MarketSnapshot[] = [
  {
    name: 'Crude Oil (Brent)',
    value: '$87.42',
    change: '+2.3%',
    trend: 'up',
    icon: 'TrendingUp',
  },
  {
    name: 'Natural Gas',
    value: '$3.12',
    change: '-1.2%',
    trend: 'down',
    icon: 'Activity',
  },
  {
    name: 'Solar Index',
    value: '1,247',
    change: '+5.7%',
    trend: 'up',
    icon: 'Sun',
  },
  {
    name: 'RE Adoption',
    value: '38.2%',
    change: '+3.1%',
    trend: 'up',
    icon: 'Zap',
  },
  {
    name: 'Carbon Credits',
    value: '€92.50',
    change: '+1.8%',
    trend: 'up',
    icon: 'Leaf',
  },
  {
    name: 'EV Growth',
    value: '+40%',
    change: 'YoY',
    trend: 'up',
    icon: 'Battery',
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    interval: 'month',
    features: [
      'Access to daily news articles',
      'Basic market snapshots',
      'Weekly newsletter',
      'Community forum access',
      'Mobile app access',
    ],
    cta: 'Get Started',
  },
  {
    id: 'pro',
    name: 'Energy Pro',
    price: 49,
    interval: 'month',
    recommended: true,
    features: [
      'Everything in Free',
      'Premium analysis & insights',
      'Real-time market data',
      'Advanced charting tools',
      'Expert forecasts & reports',
      'API access',
      'Priority support',
      'Ad-free experience',
    ],
    cta: 'Get Started',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 199,
    interval: 'month',
    features: [
      'Everything in Energy Pro',
      'Custom research requests',
      'White-label reports',
      'Dedicated account manager',
      'Team collaboration tools',
      'Unlimited API calls',
      'SLA guarantee',
      'Custom integrations',
    ],
    cta: 'Get Started',
  },
];

export const emissionsTrendData: EnergyData[] = [
  { date: '2020', value: 34.8 },
  { date: '2021', value: 36.3 },
  { date: '2022', value: 36.8 },
  { date: '2023', value: 37.4 },
  { date: '2024', value: 36.9 },
  { date: '2025', value: 35.8 },
  { date: '2026', value: 34.2 },
];

export const hydrogenProductionData: EnergyData[] = [
  { date: '2022', value: 94, label: 'Green H2' },
  { date: '2023', value: 145, label: 'Green H2' },
  { date: '2024', value: 230, label: 'Green H2' },
  { date: '2025', value: 380, label: 'Green H2' },
  { date: '2026', value: 610, label: 'Green H2' },
];

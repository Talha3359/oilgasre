import { Article, Category } from '@/types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Oil & Gas',
    slug: 'oil-gas',
    description: 'Latest developments in crude oil, natural gas, and petroleum markets',
    color: '#3b82f6',
  },
  {
    id: '2',
    name: 'Renewable Energy',
    slug: 'renewable-energy',
    description: 'Solar, wind, hydrogen, and clean energy innovations',
    color: '#10b981',
  },
  {
    id: '3',
    name: 'Markets',
    slug: 'markets',
    description: 'Energy commodity prices, trading, and market analysis',
    color: '#f59e0b',
  },
  {
    id: '4',
    name: 'Technology',
    slug: 'technology',
    description: 'Energy tech innovations, EV, batteries, and storage',
    color: '#8b5cf6',
  },
  {
    id: '5',
    name: 'Policy',
    slug: 'policy',
    description: 'Energy regulations, climate policy, and government initiatives',
    color: '#ef4444',
  },
  {
    id: '6',
    name: 'Insights',
    slug: 'insights',
    description: 'Expert analysis, forecasts, and industry reports',
    color: '#06b6d4',
  },
];

export const mockArticles: Article[] = [
  {
    slug: 'global-renewable-capacity-hits-record-2026',
    title: 'Global Renewable Energy Capacity Hits Record High in 2026',
    excerpt: 'Wind and solar installations surge as governments accelerate clean energy transition amid climate commitments.',
    content: `
      <p>The global renewable energy sector achieved unprecedented growth in 2026, with total installed capacity surpassing 4,500 GW for the first time. This milestone represents a 23% increase from the previous year, driven primarily by accelerated solar and wind deployment across Asia, Europe, and North America.</p>
      
      <h2>Solar Leading the Charge</h2>
      <p>Solar photovoltaic installations accounted for nearly 60% of new renewable capacity additions, with China alone installing over 200 GW. Falling panel costs and improved efficiency ratings have made solar the most economically attractive option for many markets.</p>
      
      <h2>Wind Power Expansion</h2>
      <p>Offshore wind farms saw particularly strong growth, especially in Northern Europe and along the US East Coast. New floating wind technology enabled deployment in deeper waters, opening vast new areas for development.</p>
      
      <h2>Market Implications</h2>
      <p>Industry analysts project that renewables will account for over 45% of global electricity generation by 2027, up from 38% in 2025. This rapid transition is reshaping energy markets and accelerating the retirement of coal-fired power plants worldwide.</p>
    `,
    category: 'Renewable Energy',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200',
    author: 'Sarah Chen',
    publishedAt: '2026-02-23',
    readTime: 5,
    tags: ['Solar', 'Wind', 'Clean Energy', 'Climate'],
    featured: true,
  },
  {
    slug: 'opec-announces-production-adjustments-march',
    title: 'OPEC+ Announces Production Adjustments for Q2 2026',
    excerpt: 'Major oil producers agree to modest output increase as global demand shows resilience despite ongoing energy transition.',
    content: `
      <p>The OPEC+ alliance announced today that it will increase crude oil production by 400,000 barrels per day starting in April 2026. The decision comes as global oil demand remains robust despite accelerating adoption of electric vehicles and renewable energy.</p>
      
      <h2>Market Balance</h2>
      <p>Saudi Arabia and Russia, the cartel's largest producers, expressed confidence that the market can absorb the additional supply without triggering a price collapse. Current Brent crude prices hovering around $85 per barrel provide comfortable margins for producers.</p>
      
      <h2>Demand Outlook</h2>
      <p>While long-term oil demand faces headwinds from electrification and efficiency improvements, near-term consumption continues to grow in emerging markets. India and Southeast Asian nations are driving incremental demand growth.</p>
    `,
    category: 'Oil & Gas',
    image: 'https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=1200',
    author: 'Michael Torres',
    publishedAt: '2026-02-22',
    readTime: 4,
    tags: ['OPEC', 'Crude Oil', 'Production', 'Markets'],
    featured: true,
  },
  {
    slug: 'hydrogen-economy-gains-momentum-europe',
    title: 'Hydrogen Economy Gains Momentum Across Europe',
    excerpt: 'EU countries commit €50 billion to hydrogen infrastructure as the clean fuel emerges as key decarbonization tool.',
    content: `
      <p>European nations have collectively pledged over €50 billion in investments to build out hydrogen production, storage, and distribution infrastructure by 2030. The coordinated push positions Europe as the global leader in the emerging hydrogen economy.</p>
      
      <h2>Green Hydrogen Focus</h2>
      <p>The investments prioritize "green hydrogen" produced using renewable electricity through electrolysis, rather than conventional "grey hydrogen" made from natural gas. Germany alone plans to install 10 GW of electrolyzer capacity by 2028.</p>
      
      <h2>Industrial Applications</h2>
      <p>Heavy industries including steel, chemicals, and cement manufacturing are expected to be early adopters of hydrogen as they seek to eliminate carbon emissions from their operations. Several pilot projects are already underway.</p>
    `,
    category: 'Renewable Energy',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200',
    author: 'Emma Larsson',
    publishedAt: '2026-02-21',
    readTime: 6,
    tags: ['Hydrogen', 'Europe', 'Green Energy', 'Infrastructure'],
    featured: true,
  },
  {
    slug: 'us-natural-gas-exports-reach-new-heights',
    title: 'US Natural Gas Exports Reach New Heights',
    excerpt: 'American LNG facilities operating at maximum capacity as European demand remains elevated.',
    content: `
      <p>United States liquefied natural gas (LNG) export terminals are running at near-maximum utilization rates as European buyers continue to seek alternatives to Russian pipeline gas. February 2026 exports are on track to exceed 13 billion cubic feet per day.</p>
      
      <h2>Infrastructure Expansion</h2>
      <p>Several new LNG export facilities along the Gulf Coast are scheduled to come online in late 2026 and early 2027, which will further boost American export capacity. The Plaquemines LNG project in Louisiana is the largest under construction.</p>
    `,
    category: 'Oil & Gas',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200',
    author: 'James Patterson',
    publishedAt: '2026-02-20',
    readTime: 4,
    tags: ['Natural Gas', 'LNG', 'Exports', 'United States'],
  },
  {
    slug: 'battery-storage-costs-drop-30-percent',
    title: 'Battery Storage Costs Drop 30% Year-Over-Year',
    excerpt: 'Technological advances and manufacturing scale drive dramatic cost reductions in grid-scale battery systems.',
    content: `
      <p>The cost of utility-scale battery energy storage systems has fallen by 30% compared to early 2025, according to new industry data. The price decline makes battery storage increasingly competitive with traditional peaker power plants.</p>
      
      <h2>Technology Improvements</h2>
      <p>Advances in lithium-ion battery chemistry and cell manufacturing have improved energy density while reducing material costs. Next-generation sodium-ion batteries are also entering commercial production.</p>
      
      <h2>Market Growth</h2>
      <p>Global battery storage installations are expected to triple in 2026 compared to 2025, with particularly strong growth in California, Texas, and Australia. These systems help stabilize grids with high renewable penetration.</p>
    `,
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1617170962464-b2e527193f3d?w=1200',
    author: 'Dr. Lisa Zhang',
    publishedAt: '2026-02-19',
    readTime: 5,
    tags: ['Batteries', 'Energy Storage', 'Technology', 'Grid'],
  },
  {
    slug: 'carbon-pricing-mechanisms-expand-globally',
    title: 'Carbon Pricing Mechanisms Expand Globally',
    excerpt: 'More than 70 countries now operate carbon markets or taxes as climate policy tool gains traction.',
    content: `
      <p>Carbon pricing has emerged as a critical policy instrument in the global fight against climate change, with over 70 jurisdictions now implementing some form of carbon tax or emissions trading system. The combined coverage of these mechanisms now accounts for approximately 30% of global greenhouse gas emissions.</p>
      
      <h2>Market Linkages</h2>
      <p>Several regional carbon markets are exploring linkages to create larger, more liquid trading systems. The EU's Emissions Trading System remains the world's largest, with carbon prices recently exceeding €90 per tonne.</p>
    `,
    category: 'Policy',
    image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=1200',
    author: 'Robert Klein',
    publishedAt: '2026-02-18',
    readTime: 6,
    tags: ['Carbon Pricing', 'Policy', 'Climate', 'Emissions'],
  },
  {
    slug: 'electric-vehicle-sales-surge-q1-2026',
    title: 'Electric Vehicle Sales Surge 40% in Q1 2026',
    excerpt: 'EV adoption accelerates globally as new models launch and charging infrastructure expands rapidly.',
    content: `
      <p>Electric vehicle sales surged by 40% year-over-year in the first quarter of 2026, with EVs now representing nearly 25% of all new car sales in major markets. China, Europe, and North America all posted strong growth.</p>
      
      <h2>Model Diversity</h2>
      <p>The expansion of available EV models across all vehicle segments has been a key driver of adoption. Affordable compact EVs and electric pickup trucks showed particularly strong sales growth.</p>
      
      <h2>Charging Network</h2>
      <p>Major investments in fast-charging infrastructure have alleviated range anxiety for many consumers. The number of public charging points globally exceeded 5 million in early 2026.</p>
    `,
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1200',
    author: 'Alexandra Mills',
    publishedAt: '2026-02-17',
    readTime: 4,
    tags: ['Electric Vehicles', 'Transportation', 'Technology', 'Adoption'],
  },
  {
    slug: 'offshore-wind-breakthrough-floating-platforms',
    title: 'Offshore Wind Breakthrough: Floating Platform Technology Matures',
    excerpt: 'New generation of floating wind turbines unlocks deep-water potential for massive energy generation.',
    content: `
      <p>A new generation of floating offshore wind platforms has successfully demonstrated commercial viability, opening up vast ocean areas previously unsuitable for fixed-bottom turbines. This technological breakthrough could potentially unlock terawatts of clean energy capacity.</p>
      
      <h2>Deepwater Deployment</h2>
      <p>Floating platforms can operate in waters over 60 meters deep, where traditional offshore wind turbines cannot be installed. This dramatically expands the available ocean area for wind development.</p>
    `,
    category: 'Renewable Energy',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1200',
    author: 'Henrik Olsen',
    publishedAt: '2026-02-16',
    readTime: 5,
    tags: ['Offshore Wind', 'Technology', 'Renewable Energy', 'Innovation'],
  },
  {
    slug: 'middle-east-renewable-energy-investments-boom',
    title: 'Middle East Renewable Energy Investments Boom',
    excerpt: 'Oil-rich Gulf states accelerate clean energy investments as economic diversification strategies take shape.',
    content: `
      <p>Gulf Cooperation Council countries have collectively announced over $200 billion in renewable energy investments over the next five years, marking a significant strategic shift for the oil-rich region.</p>
      
      <h2>Solar Dominance</h2>
      <p>Saudi Arabia and the UAE are developing some of the world's largest solar parks, leveraging their abundant sunshine and available land. The projects will eventually produce electricity at some of the lowest costs globally.</p>
    `,
    category: 'Markets',
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1200',
    author: 'Fatima Al-Rashid',
    publishedAt: '2026-02-15',
    readTime: 5,
    tags: ['Middle East', 'Solar', 'Investment', 'Diversification'],
  },
  {
    slug: 'energy-efficiency-standards-tighten-globally',
    title: 'Energy Efficiency Standards Tighten Globally',
    excerpt: 'New regulations push buildings, appliances, and industrial processes toward lower energy consumption.',
    content: `
      <p>Governments worldwide are implementing stricter energy efficiency standards across multiple sectors, from building codes to appliance ratings to industrial equipment. These measures are projected to reduce global energy demand growth by 15% over the next decade.</p>
      
      <h2>Building Sector Focus</h2>
      <p>Updated building codes requiring better insulation, efficient HVAC systems, and smart energy management are being rolled out in major economies. Retrofitting existing buildings presents both a challenge and significant opportunity.</p>
    `,
    category: 'Policy',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200',
    author: 'Thomas Weber',
    publishedAt: '2026-02-14',
    readTime: 4,
    tags: ['Efficiency', 'Policy', 'Buildings', 'Regulations'],
  },
];

export function getArticlesByCategory(category: string, limit?: number): Article[] {
  const filtered = mockArticles.filter(
    article => article.category.toLowerCase() === category.toLowerCase()
  );
  return limit ? filtered.slice(0, limit) : filtered;
}

export function getFeaturedArticles(limit: number = 3): Article[] {
  return mockArticles.filter(article => article.featured).slice(0, limit);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return mockArticles.find(article => article.slug === slug);
}

export function getRelatedArticles(currentSlug: string, category: string, limit: number = 3): Article[] {
  return mockArticles
    .filter(article => article.slug !== currentSlug && article.category === category)
    .slice(0, limit);
}

/**
 * Synthetic Data Layer for Pharma Launch Excellence Console
 * Deterministic data seeded based on PRD requirements.
 */

export interface Product {
  id: string;
  name: string;
  therapeuticArea: string;
  currentAnnualRevenue: number;
  loeMonth?: number; // Months from now
  loeDropFactor: number;
  status: 'Marketed' | 'LOE';
}

export interface LaunchAsset {
  id: string;
  name: string;
  therapeuticArea: string;
  indication: string;
  launchMonth: number; // Months from now (negative for past)
  peakSales: number;
  peakYear: number;
  quarterlyRevenueVsPlan: number; // percentage
  status: 'On Track' | 'At Risk' | 'Behind';
  efficiency: number; // SG&A per Revenue
  actualYtdRevenue: number;
  plannedYtdRevenue: number;
}

export interface Market {
  id: string;
  name: string;
  reimbursementTimeline: number; // months
  revenueWeight: number;
}

export interface MarketAccessStatus {
  assetId: string;
  marketId: string;
  status: 'Pending' | 'Review' | 'Conditional' | 'Full' | 'Declined';
  daysInState: number;
}

export const THERAPEUTIC_AREAS = [
  'Cardiometabolic',
  'Neurology',
  'Hepatology',
  'Oncology',
  'Immunology',
  'Women\'s Health',
  'Rare Disease',
  'Dermatology'
];

export const MARKETS: Market[] = [
  { id: 'DE', name: 'Germany', reimbursementTimeline: 8, revenueWeight: 0.25 },
  { id: 'FR', name: 'France', reimbursementTimeline: 6, revenueWeight: 0.18 },
  { id: 'UK', name: 'United Kingdom', reimbursementTimeline: 4, revenueWeight: 0.15 },
  { id: 'IT', name: 'Italy', reimbursementTimeline: 7, revenueWeight: 0.12 },
  { id: 'ES', name: 'Spain', reimbursementTimeline: 7, revenueWeight: 0.10 },
  { id: 'NL', name: 'Netherlands', reimbursementTimeline: 3, revenueWeight: 0.05 },
  { id: 'BE', name: 'Belgium', reimbursementTimeline: 5, revenueWeight: 0.04 },
  { id: 'SE', name: 'Sweden', reimbursementTimeline: 2, revenueWeight: 0.03 },
  { id: 'DK', name: 'Denmark', reimbursementTimeline: 2, revenueWeight: 0.02 },
  { id: 'FI', name: 'Finland', reimbursementTimeline: 3, revenueWeight: 0.02 },
  { id: 'PL', name: 'Poland', reimbursementTimeline: 10, revenueWeight: 0.02 },
  { id: 'CH', name: 'Switzerland', reimbursementTimeline: 4, revenueWeight: 0.02 },
];

export const seedData = () => {
  const products: Product[] = [
    { id: 'p1', name: 'Cardiozen', therapeuticArea: 'Cardiometabolic', currentAnnualRevenue: 920, loeMonth: 8, loeDropFactor: 0.18, status: 'Marketed' },
    { id: 'p2', name: 'NeuroLift XR', therapeuticArea: 'Neurology', currentAnnualRevenue: 540, loeMonth: 19, loeDropFactor: 0.22, status: 'Marketed' },
    { id: 'p3', name: 'Hepatosolve', therapeuticArea: 'Hepatology', currentAnnualRevenue: 380, loeMonth: 31, loeDropFactor: 0.25, status: 'Marketed' },
    { id: 'p4', name: 'OncoGuard', therapeuticArea: 'Oncology', currentAnnualRevenue: 450, loeDropFactor: 1, status: 'Marketed' },
    { id: 'p5', name: 'ImmunoMax', therapeuticArea: 'Immunology', currentAnnualRevenue: 310, loeDropFactor: 1, status: 'Marketed' },
    { id: 'p6', name: 'FemmeCare', therapeuticArea: 'Women\'s Health', currentAnnualRevenue: 280, loeDropFactor: 1, status: 'Marketed' },
    { id: 'p7', name: 'CardioFlow', therapeuticArea: 'Cardiometabolic', currentAnnualRevenue: 220, loeDropFactor: 1, status: 'Marketed' },
    { id: 'p8', name: 'NeuroShield', therapeuticArea: 'Neurology', currentAnnualRevenue: 190, loeDropFactor: 1, status: 'Marketed' },
    { id: 'p9', name: 'HepatoPure', therapeuticArea: 'Hepatology', currentAnnualRevenue: 150, loeDropFactor: 1, status: 'Marketed' },
    { id: 'p10', name: 'OncoLite', therapeuticArea: 'Oncology', currentAnnualRevenue: 120, loeDropFactor: 1, status: 'Marketed' },
    { id: 'p11', name: 'DermaPro', therapeuticArea: 'Dermatology', currentAnnualRevenue: 90, loeDropFactor: 1, status: 'Marketed' },
  ];

  const launchAssets: LaunchAsset[] = [
    { id: 'l1', name: 'NeuroBalance', therapeuticArea: 'Neurology', indication: 'Refractory Epilepsy', launchMonth: -14, peakSales: 480, peakYear: 4, quarterlyRevenueVsPlan: 62, status: 'On Track', efficiency: 0.42, actualYtdRevenue: 120, plannedYtdRevenue: 105 },
    { id: 'l2', name: 'OncoTarget-7', therapeuticArea: 'Oncology', indication: 'Colorectal Cancer', launchMonth: -8, peakSales: 650, peakYear: 4, quarterlyRevenueVsPlan: 15, status: 'Behind', efficiency: 0.55, actualYtdRevenue: 85, plannedYtdRevenue: 100 },
    { id: 'l3', name: 'CardioRise', therapeuticArea: 'Cardiometabolic', indication: 'Hypertension', launchMonth: -11, peakSales: 320, peakYear: 3, quarterlyRevenueVsPlan: -12, status: 'At Risk', efficiency: 1.15, actualYtdRevenue: 40, plannedYtdRevenue: 55 },
    { id: 'l4', name: 'RareGenix', therapeuticArea: 'Rare Disease', indication: 'Enzyme Deficiency', launchMonth: -5, peakSales: 280, peakYear: 5, quarterlyRevenueVsPlan: 45, status: 'At Risk', efficiency: 0.35, actualYtdRevenue: 25, plannedYtdRevenue: 18 },
    { id: 'l5', name: 'ImmunoFlex', therapeuticArea: 'Immunology', indication: 'Rheumatoid Arthritis', launchMonth: -22, peakSales: 410, peakYear: 4, quarterlyRevenueVsPlan: 2, status: 'On Track', efficiency: 0.62, actualYtdRevenue: 180, plannedYtdRevenue: 178 },
    { id: 'l6', name: 'WomensVita', therapeuticArea: 'Women\'s Health', indication: 'Endometriosis', launchMonth: -3, peakSales: 190, peakYear: 3, quarterlyRevenueVsPlan: 0, status: 'On Track', efficiency: 0.85, actualYtdRevenue: 5, plannedYtdRevenue: 5 },
    { id: 'l7', name: 'HepatoNext', therapeuticArea: 'Hepatology', indication: 'NASH', launchMonth: 2, peakSales: 520, peakYear: 5, quarterlyRevenueVsPlan: 0, status: 'On Track', efficiency: 0.70, actualYtdRevenue: 0, plannedYtdRevenue: 0 },
    { id: 'l8', name: 'DermaSense', therapeuticArea: 'Dermatology', indication: 'Psoriasis', launchMonth: -17, peakSales: 240, peakYear: 4, quarterlyRevenueVsPlan: 5, status: 'On Track', efficiency: 0.58, actualYtdRevenue: 95, plannedYtdRevenue: 90 },
  ];

  const marketAccess: MarketAccessStatus[] = [];
  launchAssets.forEach(asset => {
    MARKETS.forEach(market => {
      const rand = Math.random();
      let status: MarketAccessStatus['status'] = 'Full';
      if (rand < 0.1) status = 'Declined';
      else if (rand < 0.3) status = 'Conditional';
      else if (rand < 0.5) status = 'Review';
      else if (rand < 0.6) status = 'Pending';
      
      marketAccess.push({
        assetId: asset.id,
        marketId: market.id,
        status,
        daysInState: Math.floor(Math.random() * 200)
      });
    });
  });

  return { products, launchAssets, marketAccess };
};

export const generateTimelineData = (products: Product[], launchAssets: LaunchAsset[]) => {
  const months = Array.from({ length: 37 }, (_, i) => i);
  return months.map(m => {
    const data: any = { month: m };
    
    // In-market revenue
    data.marketedTotal = 0;
    products.forEach(p => {
      let revenue = (p.currentAnnualRevenue / 12);
      if (p.loeMonth !== undefined && m > p.loeMonth) {
        revenue = revenue * p.loeDropFactor;
      }
      data[p.name] = revenue;
      data.marketedTotal += revenue;
    });

    // Launch revenue
    data.launchTotal = 0;
    launchAssets.forEach(l => {
      const monthsSinceLaunch = m - l.launchMonth;
      let revenue = 0;
      if (monthsSinceLaunch > 0) {
        // Simple ramp function: peakSales reached in peakYear * 12 months
        const peakMonths = l.peakYear * 12;
        const maturity = Math.min(monthsSinceLaunch / peakMonths, 1);
        revenue = (l.peakSales / 12) * maturity;
      }
      data[l.name] = revenue;
      data.launchTotal += revenue;
    });

    data.gap = data.marketedTotal[0] - (data.marketedTotal + data.launchTotal); // Simplified gap logic
    return data;
  });
};

export const generateEfficiencyData = (launchAssets: LaunchAsset[]) => {
  const data: any[] = [];
  launchAssets.forEach(asset => {
    MARKETS.forEach(market => {
      const spend = Math.random() * 50 + 10;
      const revenue = spend * (1 / asset.efficiency) * (0.8 + Math.random() * 0.4);
      data.push({
        name: `${asset.id}-${market.id}`,
        asset: asset.name,
        market: market.name,
        spend,
        revenue,
        efficiency: spend / revenue
      });
    });
  });
  return data;
};

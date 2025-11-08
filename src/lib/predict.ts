export type IPOItem = {
  searchId?: string;
  symbol?: string;
  companyName?: string;
  logoUrl?: string;
  overallSubscription?: number;
  categories?: Array<{
    category?: string;
    lotSize?: number;
    minPrice?: number;
    maxPrice?: number;
  }>;
  bidStartTimestamp?: number;
  bidEndTimestamp?: number;
  issueSize?: number; // may not exist on this API; kept for future use
};

export type Prediction = {
  score: number; // 0..100
  suggestion: 'Apply (positive)' | 'Cautious / Research' | 'Skip (low confidence)';
  expectedListingGainPercent: number; // rough %
  reasons: string[];
};

// simple, transparent heuristic (educational only)
export function predictIPO(ipo: IPOItem): Prediction {
  const overallSub = Number(ipo.overallSubscription || 0);
  const indCat = (ipo.categories || []).find(c => c?.category === 'IND') || ipo.categories?.[0];
  const low = Number(indCat?.minPrice || 0);
  const high = Number(indCat?.maxPrice || 0);
  const lotSize = Number(indCat?.lotSize || 0);

  const reasons: string[] = [];
  let subScore = 0;
  if (overallSub > 0) {
    subScore = Math.min(40, overallSub * 10); // 0..40 approx
    reasons.push(`overall subscription: ${overallSub}x`);
  } else {
    reasons.push('overall subscription not available');
  }

  let bandPenalty = 0;
  if (low > 0 && high >= low) {
    const widthPct = ((high - low) / low) * 100;
    bandPenalty = Math.min(15, widthPct / 2); // wider band = slightly lower score
    reasons.push(`price band width: ${widthPct.toFixed(2)}%`);
  } else {
    reasons.push('price band missing');
  }

  let lotBonus = 0;
  if (lotSize > 0) {
    lotBonus = Math.min(10, 10 - Math.log10(lotSize + 1)); // tiny nudge
    reasons.push(`lot size: ${lotSize}`);
  }

  const raw = 30 + subScore + lotBonus - bandPenalty;
  const score = Math.max(0, Math.min(100, Math.round(raw)));
  const suggestion =
    score >= 60 ? 'Apply (positive)' :
    score >= 40 ? 'Cautious / Research' :
    'Skip (low confidence)';

  let expGain = 0;
  expGain += Math.min(50, overallSub * 8);
  if (low > 0 && high >= low) expGain += Math.max(0, 10 - bandPenalty);
  expGain = Math.round(expGain);

  return { score, suggestion, expectedListingGainPercent: expGain, reasons };
}


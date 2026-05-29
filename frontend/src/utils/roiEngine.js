// Baseline conversion rates relative to INR (₹)
export const CURRENCIES = {
  INR: { symbol: '₹', rate: 1, label: 'INR (₹)' },
  USD: { symbol: '$', rate: 1 / 83, label: 'USD ($)' },
  EUR: { symbol: '€', rate: 1 / 90, label: 'EUR (€)' }
};

// Strict keyword scoring arrays
const HIGH_VALUE_KEYWORDS = ['decision', 'blocker', 'outage', 'crisis', 'strategy', 'launch', 'review', 'incident', 'postmortem', 'planning'];
const LOW_VALUE_KEYWORDS = ['sync', 'catch up', 'status', 'update', 'general', 'chat', 'discussion', 'standup', 'routine', 'casual'];

/**
 * Evaluates the meeting ROI strictly based on financial burn rate and agenda value.
 * @param {string} agenda 
 * @param {number} costInINR - Total meeting cost normalized to INR
 * @param {number} durationMinutes 
 */
export const calculateROI = (agenda, costInINR, durationMinutes) => {
  if (!agenda || agenda.trim().length < 5) {
    return {
      status: 'NEUTRAL',
      color: 'text-slate-400 border-slate-700 bg-slate-900/50',
      message: 'Waiting for a valid agenda to run the ROI optimization matrix...'
    };
  }

  const cleanAgenda = agenda.toLowerCase();
  let score = 5; // Neutral starting baseline

  // Evaluate Agenda Weights
  HIGH_VALUE_KEYWORDS.forEach(word => { if (cleanAgenda.includes(word)) score += 3; });
  LOW_VALUE_KEYWORDS.forEach(word => { if (cleanAgenda.includes(word)) score -= 3; });

  const burnRatePerMinute = costInINR / (durationMinutes || 1);

  // Strict Threshold Adjustments
  // If burn rate is over ₹150/minute (approx ₹9000/hr) and agenda is weak, penalize heavily.
  if (burnRatePerMinute > 150 && score <= 5) score -= 4;
  // If burn rate is low but it's an emergency/outage topic, boost it.
  if (cleanAgenda.includes('outage') || cleanAgenda.includes('crisis')) score += 5;

  // Output absolute, uncompromising verdicts
  if (score >= 8) {
    return {
      status: 'HIGH ROI',
      color: 'text-emerald-400 border-emerald-500/30 bg-emerald-950/20',
      message: '⚡ Approved. The critical, actionable nature of this agenda justifies the team burn rate. Proceed with the invite.'
    };
  } else if (score >= 5) {
    return {
      status: 'CONDITIONAL',
      color: 'text-amber-400 border-amber-500/30 bg-amber-950/20',
      message: '⚠️ Warning. Keep this brief. Ensure clear, definitive outcomes are reached within the first 15 minutes to avoid wasting capital.'
    };
  } else {
    return {
      status: 'CRITICAL FAILURE',
      color: 'text-rose-400 border-rose-500/30 bg-rose-950/20',
      message: `🔴 CANCEL THIS MEETING immediately. A burn rate of ₹${Math.round(burnRatePerMinute)}/min is completely unjustified for routine updates or syncs. Use an asynchronous Slack channel or Email instead.`
    };
  }
};

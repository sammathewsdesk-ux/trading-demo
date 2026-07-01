// ============================================================================
// MICRO-RUNS — short, grounded agent runs generated per value-chain activity,
// used by the Explorer's "watch an agent do this" action. Grounded in the
// activity's own description, its mapped AI use case and the owning agent.
// ============================================================================
import { agentById } from '../../data/agents.js';

const AREA_AGENT = {
  'trading-strategy': 'origination',
  'pre-trade': 'market-intel',
  'insights': 'market-intel',
  'physical-trading': 'execution',
  'financial-trading': 'execution',
  'physical-ops': 'scheduling',
  'financial-ops': 'settlement',
  'risk-mgmt': 'risk-credit',
  'settlement-compliance': 'settlement',
  'accounting': 'settlement',
};
const ACT_AGENT = {
  contracts: 'origination',
  quotes: 'origination',
  'regulatory-reporting': 'compliance',
  'compliance-reporting': 'compliance',
  confirms: 'settlement',
};

export function pickAgentFor(activity) {
  const id = ACT_AGENT[activity.id] || AREA_AGENT[activity.areaId] || 'market-intel';
  return agentById(id) || agentById('market-intel');
}

export function microRun(activity) {
  const agent = pickAgentFor(activity);
  const ai = (activity.ai && activity.ai[0]) || { label: 'AI assistance', enablers: [] };
  const t = agent.tools;
  return [
    { type: 'status', text: `${agent.name} · ${activity.name}` },
    { type: 'reason', agent: agent.id, text: `${activity.desc} I am applying “${ai.label}” to accelerate this step, grounded in the ${activity.areaName} process.` },
    { type: 'tool', agent: agent.id, tool: t[0], args: { activity: activity.id }, result: `${activity.name} context assembled`, ms: 760 },
    { type: 'tool', agent: agent.id, tool: t[1] || t[0], args: { step: activity.name }, result: 'proposed action prepared', ms: 780 },
    { type: 'output', agent: agent.id, text: `Completed ${activity.name.toLowerCase()} with a full audit trail — an example of “${ai.label}” applied to ${activity.domainName} → ${activity.areaName}.` },
  ];
}

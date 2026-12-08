export function buildPaginationTelemetry(outcome, loadedCount) {
  return {
    outcome: ['success', 'failure', 'cancelled'].includes(outcome) ? outcome : 'failure',
    loadedCount: Math.max(0, Number(loadedCount) || 0),
  };
}

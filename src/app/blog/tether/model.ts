// Event-driven illustration only. No clock, network, credentials or motor I/O.
export type Request = 'Drive straight' | 'Turn left';
type Phase = 'active' | 'revoked' | 'expired' | 'locked' | 'ready';
export type State = { phase: Phase; session: number; request: Request; replay: boolean };
export type Action = 'revoke' | 'expire' | 'restore' | 'authorize' | 'replay' | 'send' | 'reset';
export const initial: State = { phase: 'active', session: 1, request: 'Turn left', replay: false };

export function transition(state: State, action: Action): State {
  const { phase, session } = state;
  if (action === 'reset') return initial;
  if (phase === 'expired') return action === 'restore' ? { ...state, phase: 'locked' } : state;
  if (action === 'expire') return { ...state, phase: 'expired', replay: false };
  if (action === 'revoke' && (phase === 'active' || phase === 'ready')) {
    return { ...state, phase: 'revoked', replay: false };
  }
  if (action === 'authorize' && (phase === 'locked' || phase === 'revoked')) {
    return { ...state, phase: 'ready', session: session + 1, replay: false };
  }
  if (phase === 'ready' && action === 'replay') return { ...state, replay: true };
  if (phase === 'ready' && action === 'send') return { ...state, phase: 'active', request: 'Drive straight', replay: false };
  return state;
}

export function describe({phase,session,request,replay}: State) {
  switch (phase) {
    case 'active': return 'Session '+session+' permits “'+request+'”. The controller admits this request. The model does not simulate wheel motion.';
    case 'revoked': return 'The planner is still online. Tether cancels the active request, clears the queue and rejects further commands. The local controller must now bring the rover to rest.';
    case 'expired': return 'The operator link went silent and the permission deadline passed. Tether cancels pending motion and requests a local stop. No stopping distance is known.';
    case 'locked': return 'The operator link is back. Motion stays locked until the operator grants fresh permission.';
    case 'ready': return replay
      ? 'Rejected. The queued turn came from session 1. Session '+session+' cannot reuse it, even though the operator granted permission again.'
      : 'Session '+session+' is authorized. Nothing resumes automatically. Compare a delayed turn from session 1 with a fresh request to drive straight.';
  }
}

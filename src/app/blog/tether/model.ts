// Explanatory state machine only. No clock, network, cryptography or motor I/O.
export type State = 'permitted' | 'revoked' | 'offline' | 'locked';
export type Action = 'revoke' | 'drop' | 'restore' | 'authorize';

export function transition(state: State, action: Action): State {
  if (action === 'drop') return 'offline';
  if (state === 'offline') return action === 'restore' ? 'locked' : state;
  if (action === 'revoke') return 'revoked';
  if (action === 'authorize') return 'permitted';
  return state;
}

export const explanation: Record<State, string> = {
  permitted: 'The operator has authorized a step. The model admits a fresh request that stays within that permission.',
  revoked: 'The AI is still connected. Its next step request reaches the controller, which rejects it because the operator withdrew permission.',
  offline: 'The link has failed and the local deadline has passed. The controller discards pending requests and calls for a controlled stop.',
  locked: 'The connection is back. Old requests stay invalid. The controller rejects a new request until the operator explicitly authorizes a new session.',
};

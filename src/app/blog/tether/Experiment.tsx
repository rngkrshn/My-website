'use client';

import { useReducer } from 'react';
import { transition, initial, describe } from './model';
import s from '../paper.module.css';

export default function Experiment() {
  const [state, act] = useReducer(transition, initial);
  const {phase, session, replay} = state;
  const offline = phase === 'expired';
  const allowed = phase === 'active' || phase === 'ready';
  return (
    <figure className={s.demo} aria-labelledby="figure-title">
      <figcaption id="figure-title"><b>Figure 2</b> &nbsp; / &nbsp; Can an old turn command come back?</figcaption>
      <p>Revoke permission during the turn. Leave the planner online. Grant a new session, then try replaying the old turn before sending a fresh command.</p>
      <div aria-live="polite" aria-atomic="true">
        <dl className={s.trace}>
          <div><dt>Operator link</dt><dd>{offline ? 'Lost' : 'Online'}</dd></div>
          <div><dt>Session</dt><dd>{session}</dd></div>
          <div><dt>Permission</dt><dd>{allowed ? 'Granted' : phase === 'revoked' ? 'Revoked' : offline ? 'Expired' : 'Locked'}</dd></div>
          <div><dt>Drive request</dt><dd className={phase === 'active' ? s.yes : s.no}>{phase === 'active' ? state.request : replay ? 'Rejected' : allowed ? 'Waiting' : 'Blocked'}</dd></div>
        </dl>
        <p className={s.response}>{describe(state)}</p>
      </div>
      <div className={s.controls}>
        <button disabled={!allowed} onClick={()=>act('revoke')}>Revoke permission</button>
        <button onClick={()=>act(offline ? 'restore' : 'expire')}>{offline ? 'Reconnect' : 'Lose link and expire'}</button>
        <button disabled={offline || allowed} onClick={()=>act('authorize')}>Grant new session</button>
        <button disabled={phase !== 'ready' || replay} onClick={()=>act('replay')}>Replay old turn</button>
        <button disabled={phase !== 'ready'} onClick={()=>act('send')}>Send fresh command</button>
        <button onClick={()=>act('reset')}>Reset demo</button>
      </div>
      <small>The planner stays online. Granting a session assumes rest has been confirmed. This demo models decisions only, with no physical rover, clock or measured results.</small>
    </figure>
  );
}

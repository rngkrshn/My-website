'use client';

import { useReducer } from 'react';
import { transition, explanation } from './model';
import s from '../paper.module.css';

export default function Experiment() {
  const [state, act] = useReducer(transition, 'permitted');
  const online = state !== 'offline';
  const allowed = state === 'permitted';
  return (
    <figure className={s.demo} aria-labelledby="figure-title">
      <figcaption id="figure-title"><b>Figure 2</b> &nbsp; / &nbsp; A request to take one more step</figcaption>
      <p>Try withdrawing permission while the link stays up. Then disconnect and reconnect without authorizing a new session.</p>
      <div aria-live="polite" aria-atomic="true">
        <dl className={s.trace}>
          <div><dt>AI request</dt><dd>Step forward</dd></div>
          <div><dt>Connection</dt><dd>{online ? 'Online' : 'Lost'}</dd></div>
          <div><dt>Permission</dt><dd>{allowed ? 'Granted' : state === 'revoked' ? 'Revoked' : state === 'locked' ? 'Locked' : 'Expired'}</dd></div>
          <div><dt>New step</dt><dd className={allowed ? s.yes : s.no}>{allowed ? 'Admitted' : online ? 'Rejected' : 'Blocked'}</dd></div>
        </dl>
        <p className={s.response}>{explanation[state]}</p>
      </div>
      <div className={s.controls}>
        <button disabled={!allowed} onClick={()=>act('revoke')}>Revoke permission</button>
        <button onClick={()=>act(online ? 'drop' : 'restore')}>{online ? 'Disconnect' : 'Reconnect'}</button>
        <button disabled={!online || allowed} onClick={()=>act('authorize')}>Authorize again</button>
      </div>
      <small>Illustrative state model. Each click represents an event. No live AI, robot, security checks or measured timings.</small>
    </figure>
  );
}

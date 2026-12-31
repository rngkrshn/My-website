import Link from 'next/link';
import Mako from '../Mako';
import Experiment from './Experiment';
import s from '../paper.module.css';

export const metadata = {
  title: 'Tether: Who gets to stop the robot? | Srirangan Krishnaswamy',
  description: 'A proposed test on Mako Rover. If I revoke permission mid-turn while the AI keeps sending commands, how far does the rover travel?',
};

const sections = [
  ['abstract', 'Abstract'], ['question', 'Research question'], ['literature', 'Related work'],
  ['design', 'Tether'], ['method', 'Experimental plan'], ['limits', 'Limitations'],
  ['conclusion', 'Conclusion'], ['references', 'References'],
];

const sources = [
  ['ros2_control', 'Steering Controllers Library', 'https://control.ros.org/rolling/doc/ros2_controllers/steering_controllers_library/doc/userdoc.html'],
  ['Boston Dynamics', 'Keepalive Service', 'https://dev.bostondynamics.com/docs/concepts/keepalive_service'],
  ['Boston Dynamics', 'Lease Service', 'https://dev.bostondynamics.com/docs/concepts/lease_service'],
];

function Cite({n}: {n: number}) {
  return <sup><a href={'#ref-'+n} aria-label={'Reference '+n+' — '+sources[n-1][1]}>[{n}]</a></sup>;
}

export default function Tether() {
  return (
    <main className={s.sheet}>
      <div className={s.frame}>
        <article>
          <div className={s.mast}>
            <div>
              <h1 className={s.title}>Tether: Who gets to stop the robot?</h1>
              <p className={s.deck}>If I revoke permission halfway through a turn, how much farther will Mako Rover travel?</p>
              <p className={s.byline}>Research proposal &nbsp; · &nbsp; <time dateTime="2026-12-27">27 December 2026</time><br/>Revised <time dateTime="2026-12-30">30 December 2026</time></p>
            </div>
            <figure>
              <Mako />
              <figcaption><b>Figure 1</b> &nbsp; The dashed arc is a possible path after I revoke permission.</figcaption>
            </figure>
          </div>
          <div className={s.columns}>
            <nav className={s.contents} aria-label="Paper sections">
              <p>Contents</p>
              {sections.map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}
            </nav>
            <div className={s.copy}>
              <section id="abstract" className={s.abstract}>
                <h2>Abstract</h2>
                <p>Imagine I ask a robot to turn left around the corner of my desk. Halfway through the turn, I change my mind. My laptop is still connected, and the AI is still telling the robot to turn. What makes my decision take precedence?</p>
                <p>I’m designing Tether to give the operator control over whether a robot can continue carrying out an AI’s instructions. Mako Rover, my new four-wheel-drive design with front-wheel steering, replaces the original four-legged Mako. It’s the platform I plan to use to test Tether. The rover is still in CAD, and I have no physical test results to report.</p>
              </section>

              <section id="question">
                <h2>Research question</h2>
                <p>Suppose I check the log and see that the rover rejected every command sent after I pressed stop. I’d still want to know what happened to the turn it had already accepted. If the front wheels stayed angled while the rover rolled forward, the outside front corner could still hit my desk.</p>
                <blockquote>While the AI continues sending valid requests, how long does it take Tether to block further motion commands after I withdraw permission, and how far does the rover travel before it comes to rest?</blockquote>
                <p>I would measure the path of the chassis center and track the outside front corner separately. The center tells me how far the rover traveled. The corner tells me whether it cleared the desk.</p>
              </section>

              <section id="literature">
                <h2>Related work</h2>
                <h3>What happens when commands stop arriving?</h3>
                <p>The ros2_control steering library lets a controller reset a command after a timeout.<Cite n={1} /> Boston Dynamics’ Keepalive Service lets a client specify actions to take when a check-in is overdue.<Cite n={2} /> In my desk example, the planner can keep sending commands on time. A timer that watches only those messages would have no reason to expire.</p>
                <h3>Who has permission to send the next command?</h3>
                <p>Boston Dynamics’ Lease Service tracks control of robot resources and checks the lease attached to a command against the latest one it knows about.<Cite n={3} /> The part I want to borrow is the idea that an earlier grant of control can become invalid. A turn that was valid a moment ago should stay canceled even after I reconnect.</p>
                <div className={s.interpretation}>
                  <p>My experiment would connect those software decisions to a physical measurement. Two controllers could log the same rejection time and still leave the rover in different places.</p>
                </div>
              </section>

              <section id="design">
                <h2>How Tether would work</h2>
                <p>The operator would grant a short period of permission for a particular rover, session and range of speeds and steering angles. The planner could request motion within those limits. Only the operator could renew the grant.</p>
                <p>A controller on the rover would check permission when a request arrives and again before sending each update to the drive and steering servos. It would check the session, message order, age and allowed range. A late command from an earlier session would fail even if the steering angle were still within range.</p>
                <p>On revocation, Tether would cancel the active request, empty the motion queue and hand control to a local stopping routine. If the operator’s message never arrived, a local deadline would end permission. Reconnecting would leave the rover locked. Before allowing a restart, I would require confirmation that the rover had stopped, a new grant and a fresh command.</p>
                <Experiment />
                <p>The hardest part of the turn is deciding what to do with the front wheels. I want to compare keeping the current steering angle during deceleration with gradually returning the wheels toward center. I can’t tell from the command log alone which path would give the desk more clearance.</p>
              </section>

              <section id="method">
                <h2>Experimental plan</h2>
                <p>I would begin in simulation. For each trial I’d replay the same sequence of speed and steering requests through two controllers. The baseline would watch for a timeout in planner messages. Tether would also require current operator permission. Both would use the same stopping routine for each paired comparison.</p>
                <table>
                  <caption>Events I would introduce in matched trials</caption>
                  <thead><tr><th scope="col">Event</th><th scope="col">What I would check</th></tr></thead>
                  <tbody>
                    <tr><th scope="row">Revoke online</th><td>Keep both links up and the planner sending commands. Record the last admitted command and the first rejection.</td></tr>
                    <tr><th scope="row">Lose the operator link</th><td>Keep the planner online. Measure how much travel occurs before the local permission deadline expires.</td></tr>
                    <tr><th scope="row">Lose the planner link</th><td>Keep the operator available. Check the command timeout common to both controllers.</td></tr>
                    <tr><th scope="row">Reconnect</th><td>Replay a queued turn before and after a new grant. Check that only a fresh request can restart motion.</td></tr>
                  </tbody>
                </table>
                <p>I’d repeat the trials on a straight path, at turn entry and during a steady turn. Within each pair I would hold initial speed, mass, surface, command rate and simulated network delay constant. I’d vary one of those conditions at a time and run the two steering routines separately.</p>
                <h3>Three moments on one clock</h3>
                <ol>
                  <li><b>Withdrawal.</b> Record when I revoke permission, or when I interrupt the link in a loss trial.</li>
                  <li><b>Lockout.</b> Record when the local controller blocks planner output. Log each request and its decision so the next message interval doesn’t distort this measurement.</li>
                  <li><b>Rest.</b> Record when chassis speed and rotation both stay below thresholds for a fixed interval. Set the thresholds, interval and trial duration before collecting data.</li>
                </ol>
                <p>I’d sum the distance between successive chassis positions along the curve. I’d report the distance before lockout and the distance after it, along with the smallest gap between the outside corner and a virtual desk. A straight line between the start and finish would miss part of the turn.</p>
                <p>For each condition I’d report the median and worst observed delay and travel, plus any unintended restarts, collisions or rejected valid commands. If a controller never locks out or the rover never stops, I’d report that failure and the distance reached at the trial limit.</p>
              </section>

              <section id="limits">
                <h2>Limitations</h2>
                <p>The demo illustrates permission decisions. It can’t predict steering response, tire slip or stopping distance. A short deadline could interrupt a valid turn on a slow connection. A longer one could let the rover travel farther if the revocation message were lost. The proposal also assumes a trustworthy operator device and local controller.</p>
                <p>Mako Rover’s hardware inventory and mechanical fit are still under review. The current design has no independent emergency stop. Before any powered trial, I would need to establish and validate an independent way to isolate drive power and prevent an unintended restart. A software rejection alone can’t establish that the rover is safe to approach.</p>
              </section>

              <section id="conclusion">
                <h2>Conclusion</h2>
                <p>I want my first test to be the turn around the desk, with the planner still online. I’d put the time Tether rejected the next command beside a trace of the rover’s front corner. If that trace crosses the edge of the desk, I’ll know exactly what the rejection message left out.</p>
              </section>

              <section id="references">
                <h2>References</h2>
                <ol className={s.sources}>
                  {sources.map(([author,title,url],i)=>
                    <li key={url} id={'ref-'+(i+1)}>
                      <span>{author}. </span><a href={url}>{title}</a>.
                    </li>)}
                </ol>
              </section>
              <div className={s.footer}><Link href="/blog/">← All posts</Link><a href="#abstract">Back to abstract ↑</a></div>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}

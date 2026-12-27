import Link from 'next/link';
import Mako from '../Mako';
import Experiment from './Experiment';
import s from '../paper.module.css';

export const metadata = {
  title: 'Tether: Who gets to stop the robot? | Srirangan Krishnaswamy',
  description: 'A proposed experiment on Mako to distinguish losing a network connection from losing permission to move.',
};

const sections = [
  ['abstract', 'Abstract'], ['question', 'Research question'], ['literature', 'Literature review'],
  ['design', 'Proposed design'], ['method', 'Experimental plan'], ['limits', 'Limitations'],
  ['conclusion', 'Conclusion'], ['references', 'References'],
];

const sources = [
  ['M. Sabouri (2026)', 'Cybersecurity of Teleoperated Quadruped Robots: A Systematic Survey of Vulnerabilities, Threats, and Open Defense Gaps', 'arXiv preprint', 'https://arxiv.org/abs/2602.23404'],
  ['Boston Dynamics', 'Spot E-Stop Service', 'SDK documentation', 'https://dev.bostondynamics.com/docs/concepts/estop_service'],
  ['Boston Dynamics', 'Spot Keepalive Service', 'SDK documentation', 'https://dev.bostondynamics.com/docs/concepts/keepalive_service.html'],
  ['S. Lee, J. Chae and K.-J. Park (2026)', 'Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer', 'arXiv preprint', 'https://arxiv.org/abs/2606.09416'],
  ['M. Hasan and S. Mohan (2019)', 'Protecting Actuators in Safety-Critical IoT Systems from Control Spoofing Attacks', 'ACM IoT S&P workshop paper', 'https://arxiv.org/abs/1908.09444'],
  ['Glowfly AI', 'PAIL: Authority and Evidence Layer for Physical AI Actions', 'Open-source project documentation', 'https://github.com/glowfly-ai/pail'],
  ['A. Watson, NVIDIA OpenShell Team (2026)', 'Can Formal Methods Govern AI-Generated Robot Actions?', 'Research note', 'https://nvidia.github.io/OpenShell-Research/dev-notes/posts/2026-08-07-formal-methods-ai-generated-robot-actions/'],
  ['M. Heydari Shahna et al. (2026)', 'From LLM Plans to Authorized Motion: Execution-Bound Authorization for Excavators', 'arXiv preprint', 'https://arxiv.org/abs/2610.14245'],
];

function Cite({n}: {n: number}) {
  return <sup><a href={'#ref-'+n} aria-label={'Reference '+n+' — '+sources[n-1][1]}>[{n}]</a></sup>;
}

export default function Tether() {
  return (
    <main className={s.sheet}>
      <div className={s.frame}>
        <div className={s.topline}>
          <Link href="/blog/">← Blog</Link>
          <span>Robotics &nbsp; / &nbsp; Research proposal</span>
        </div>
        <article>
          <div className={s.mast}>
            <div>
              <h1 className={s.title}>Tether: Who gets to stop the robot?</h1>
              <p className={s.deck}>A proposed test of human control over an AI-directed quadruped.</p>
              <p className={s.byline}>Srirangan Krishnaswamy &nbsp; · &nbsp; <time dateTime="2026-12-27">27 December 2026</time></p>
            </div>
            <figure>
              <Mako />
              <figcaption><b>Figure 1</b> &nbsp; Mako in mid-step. Concept sketch.</figcaption>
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
                <p>If I disconnect the AI directing my quadruped, Mako, I would expect it to stop. But what if I leave the connection intact and withdraw my permission for it to move? I propose Tether, a controller on the robot that checks whether a human still authorizes each requested action. I plan to compare the time it takes to reject a command with the time it takes Mako to come to rest. This article describes the design and test plan. I have no physical test results to report yet.</p>
              </section>

              <section id="question">
                <h2>01 &nbsp; Research question</h2>
                <p>Consider the front foot in Figure 1. If I press stop while that foot is in the air, should Mako put it down? My first instinct was to cut the connection to the AI. That leaves the controller with a problem. Finishing the step might move Mako farther than I intended. Cutting power could leave it without support.</p>
                <p>A review of quadruped security by Sabouri highlights why the timing matters. A disturbance can have different consequences depending on which feet are supporting the robot.<Cite n={1} /> I want to test two events separately. One is when Mako stops accepting the AI’s instructions. The other is when its body stops moving.</p>
                <blockquote>After a person withdraws permission, how quickly can Mako reject further AI commands, and how far does it travel before it reaches a stable stance?</blockquote>
              </section>

              <section id="literature">
                <h2>02 &nbsp; Literature review</h2>
                <h3>What does a working connection prove?</h3>
                <p>Boston Dynamics documents a way to require periodic check-ins from designated clients on Spot. A missed deadline can trigger a configured response, including a controlled stop followed by motor shutdown.<Cite n={2} /><Cite n={3} /> This gives me a useful starting point for a lost connection. In the case I care about most, the AI could still send every message on time. I would need a separate signal from the operator to tell whether those requests still have permission.</p>
                <h3>Where should the decision happen?</h3>
                <p>Lee, Chae and Park argue that robot middleware is a useful place to constrain model outputs and transfer control when conditions change.<Cite n={4} /> Hasan and Mohan take that separation closer to the motors. Their Contego-TEE prototype checked actuator commands in a protected part of an ARM processor on a robotic vehicle.<Cite n={5} /> For Tether, the practical question is whether every route to a motor passes through the same check. If the planner can send a command around it, the operator cannot rely on that check.</p>
                <h3>How long does an approval last?</h3>
                <p>The open-source PAIL project checks signed permissions at a robot gateway and records its decisions. Its documentation describes hardware tests with a TurtleBot3’s wheels raised.<Cite n={6} /> NVIDIA’s OpenShell team also tested an independent check on proposed actions in simulation. The team explicitly left continuous monitoring during motion for later work in that prototype.<Cite n={7} /></p>
                <p>Heydari Shahna and colleagues address the interval after approval. They tied permission to a specific excavator motion and kept checking it during execution. In their simulated dumping trials, revocation reduced the maximum volume deposited at a closed site from 1.23 to 0.33 m³.<Cite n={8} /> That remaining 0.33 m³ is the part I find most useful. The system could withdraw permission while the machine was still producing a physical effect.</p>
                <aside className={s.interpretation}>
                  <h3>My interpretation</h3>
                  <p>For Mako, I would replace the volume of material spilled with the distance its body travels after permission is withdrawn. Two controllers could reject the next instruction equally quickly and still produce very different stopping distances. Testing both at several points in a stride would let me see when that difference matters.</p>
                </aside>
              </section>

              <section id="design">
                <h2>03 &nbsp; Proposed design</h2>
                <p>Tether would sit between the remote planner and Mako’s motor controller. The planner could request a step. A separate operator device would issue short-lived permission for a particular robot, session and range of motion. The planner would have no means of renewing that permission on its own.</p>
                <p>I would use an authenticated, encrypted channel and check each request on the robot. Even a message from the right sender could be late, repeated or outside the motion the operator approved. The controller would reject those requests and record the reason.</p>
                <Experiment />
                <p>When a revocation arrives, the controller would discard queued movement requests. If the message never arrives, the local timer would let permission expire. Only a limited local stopping routine could continue. Restoring the network would leave new movement locked until the operator starts a fresh session.</p>
              </section>

              <section id="method">
                <h2>04 &nbsp; Experimental plan</h2>
                <p>I would start in simulation with the same requested gait and speed for every comparison. The baseline would check only for recent messages from the planner. Tether would also check the operator’s permission. In each condition, I would trigger the event with all feet planted, just after a front foot lifts and just before it lands.</p>
                <table>
                  <caption>Table 1 &nbsp; / &nbsp; Proposed trials and failure criteria</caption>
                  <thead><tr><th scope="col">Trial</th><th scope="col">What would count as a failure?</th></tr></thead>
                  <tbody>
                    <tr><th scope="row">Revoke while online</th><td>A new planner command reaches the motors after the controller records revocation.</td></tr>
                    <tr><th scope="row">Lose the link</th><td>The controller accepts a movement request after the local permission deadline.</td></tr>
                    <tr><th scope="row">Reconnect</th><td>An old command runs, or movement resumes without fresh operator approval.</td></tr>
                    <tr><th scope="row">Keep permission active</th><td>The controller blocks a fresh, permitted request under normal operating conditions.</td></tr>
                  </tbody>
                </table>
                <p>I would timestamp the operator’s action, the controller’s lockout and the moment Mako settles. I would track the body’s position from the first event through the last. For a repeatable definition of rest, I would set speed, tilt and contact thresholds before testing and require the robot to stay within them for a fixed interval.</p>
                <p>I would report the median and worst observed delay and travel distance for each phase, along with rejected valid commands, accepted invalid commands and any loss of balance. A trial that never reaches a stable stance would count as a failure and stay in the report.</p>
              </section>

              <section id="limits">
                <h2>05 &nbsp; Limitations</h2>
                <p>The interactive figure shows the decisions I want Tether to make. It cannot tell me whether a real robot can stop safely. A short permission window could cause frequent interruptions on a slow connection. A long one would give the robot more time to move after contact is lost.</p>
                <p>This design assumes the operator device and local controller remain trustworthy. It would not guarantee safety if either were compromised. Before any powered trials, I would need to validate the stopping routine on a supported test rig and provide an independent physical emergency stop.</p>
              </section>

              <section id="conclusion">
                <h2>06 &nbsp; Conclusion</h2>
                <p>My first test would leave the AI online and ask it to keep walking. Then I would revoke its permission. I want to know which instruction Mako refuses first, where its raised foot lands and how much farther its body moves. Those three observations would tell me what pressing stop actually means.</p>
              </section>

              <section id="references">
                <h2>References</h2>
                <ol className={s.sources}>
                  {sources.map(([author,title,kind,url],i)=>
                    <li key={url} id={'ref-'+(i+1)}>
                      <span>{author}. </span><a href={url}>{title}</a>. <span>{kind}.</span>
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

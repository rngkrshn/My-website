import Image from 'next/image';
import Link from 'next/link';
import portrait from '../../public/profile.jpg';

const experience = [
  ['FRC 9023, Future Martians', 'Director of Build', 'Sep 2023 – present',
    'I joined the team in 2023 and became Director of Build in 2025. I lead mechanical design, CAD and fabrication for our competition robot. We qualified for the FIRST Championship in Houston in 2024 and 2026.'],
  ['Scout Troop 636', 'Eagle Scout and Senior Patrol Leader', 'Jun 2021 – present',
    'I’ve mentored 20+ Scouts and was elected Senior Patrol Leader in March 2026. I earned Eagle Scout in 2026. For my Eagle project, I raised $2,600 and led a crew that built a 300-foot trail at Good Samaritan Episcopal Church.'],
  ['Skyline DECA', 'Chapter member', 'Sep 2023 – present',
    'Three top-ten finishes at the Washington State Career Development Conference. Finalist in Integrated Marketing Campaign (Product).'],
  ['iCode Sammamish', 'Instructor', 'Feb 2023 – Jun 2025',
    'Taught 300+ hours of Python, Java, robotics and CAD to more than 50 students.'],
  ['TiE Young Entrepreneurs', 'Project manager', 'Sep 2024 – Jun 2025',
    'Led the team developing RepReady, a sales training tool for car dealerships. We earned the Most Innovative Startup award.'],
  ['iStart Valley', 'Business intern', 'May – Jul 2022',
    'Led a student startup team through an entrepreneurship accelerator.'],
];

export default function CV() {
  return (
    <main className="cv">
      <div className="intro">
        <Image src={portrait} width={170} height={170} priority alt="Srirangan Krishnaswamy" />
        <h1>Srirangan Krishnaswamy</h1>
        <p>I’m a senior at Skyline High School in Sammamish, Washington. I build competition robots with the Future Martians. At home, I’m designing Mako Rover to study how an operator can withdraw permission for an AI to move a robot.</p>
        <div className="links">
          <a href="mailto:rngkrshn@gmail.com">rngkrshn@gmail.com</a>
          <a href="https://github.com/rngkrshn">GitHub</a>
          <a href="https://www.linkedin.com/in/srirangan-krishnaswamy">LinkedIn</a>
        </div>
      </div>

      <section id="education">
        <h2>Education</h2>
        <div className="entry">
          <h3>Skyline High School <span>IB Diploma candidate</span></h3>
          <div className="dates">Sep 2023 – Jun 2027</div>
          <p>IB Math AA HL, IB Physics HL, IB Computer Science, Mechatronics, Sales &amp; Marketing.</p>
        </div>
      </section>

      <section id="experience">
        <h2>Experience</h2>
        {experience.map(([org, role, dates, description]) => (
          <div className="entry" key={org}>
            <h3>{org} <span>{role}</span></h3>
            <div className="dates">{dates}</div>
            <p>{description}</p>
          </div>
        ))}
      </section>

      <section id="research">
        <h2>Research</h2>
        <p><a href="https://ajosr.org/papers/volume-4/issue-5/analytical-and-experimental-evaluation-of-hybrid-permanent-magnet-support-versus-conventional-mechanical-guidance-in-a-small-scale-transportation-system/">Hybrid magnetic levitation</a> · <cite>American Journal of Student Research</cite>, October 2026.</p>
        <p>I compared two equal-mass vehicles over 121.92 mm. The hybrid averaged 2.790 seconds and the conventional vehicle averaged 3.294 seconds across eight trials each. In a separate roll test, the hybrid stayed on the track through 180° in all eight trials.</p>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <ul className="compact">
          <li><Link href="/blog/tether/">Tether and Mako Rover</Link> I plan to measure how far a four-wheel-drive rover travels after I revoke permission mid-turn. The interactive model illustrates how the controller would handle requests.</li>
          <li><a href="https://github.com/rngkrshn/sub808-vst">808 synthesizer</a> A bass instrument I built in C++ with JUCE, available as a VST and Audio Unit.</li>
          <li><a href="https://github.com/rngkrshn/RepReady-Backend">RepReady</a> A FastAPI backend that evaluates practice sales conversations and asks follow-up questions.</li>
          <li><a href="https://github.com/rngkrshn/wellness-chatbot-slm">Wellness chatbot</a> A conversational app built around a small language model.</li>
        </ul>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <dl>
          <div><dt>Programming</dt><dd>Python, Java, C++, JavaScript, React, JUCE, Git, AWS</dd></div>
          <div><dt>Engineering</dt><dd>Onshape, Fusion 360, CAD/CAM, kinematics, OSHA 10</dd></div>
          <div><dt>Business</dt><dd>Marketing strategy, competitive analysis, startup development</dd></div>
        </dl>
      </section>

      <section id="service">
        <h2>Community service</h2>
        <p>I’ve spent 250+ hours mentoring FIRST teams and volunteering at FIRST Washington events. I earned the Gold President’s Volunteer Service Award.</p>
        <p>I also canvassed for Lin Yang’s city council campaign in Sammamish.</p>
      </section>
      <footer id="contact"><a href="mailto:rngkrshn@gmail.com">rngkrshn@gmail.com</a><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}

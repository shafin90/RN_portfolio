import { Link } from "react-router-dom";

const career = [
  { date: "Nov 2023 – Jan 2024 · 3 months", role: "Web Developer Intern", company: "Hygwell · India", detail: "This was my first engineering role. I worked mainly on web development, building the Hygwell company website and other websites with React and responsive interfaces. It taught me how to turn a design into working pages as part of a team.", person: { label: "Internship supervisor", name: "Chakri Muthyala", url: "https://www.linkedin.com/in/chakri-cv/" } },
  { date: "Feb 2024 – Jul 2024 · 6 months", role: "Full Stack Developer · Contract", company: "Hygwell · India", detail: "After the internship, I received a separate six-month contract at Hygwell. I worked on an AI product from design through development, using React, Node.js, Express, and MongoDB. We presented demos to the founders while seeking funding, but the product never launched and the startup later closed." },
  { date: "Jul 2024 – Oct 2025 · 1 year 4 months", role: "Full Stack Mobile Engineer · Contract", company: "Govihari", detail: "After Hygwell, Chakri brought me onto Govihari through a separate contract. I worked on its mobile booking app and supporting services, covering trip discovery, passenger details, add-on pricing, payment, booking history, and ticket generation. The project was delivered and is awaiting its live release.", person: { label: "Contract with", name: "Chakri Muthyala", url: "https://www.linkedin.com/in/chakri-cv/" } },
  { date: "Jul 2025 – Mar 2026 · 9 months", role: "Full Stack Developer", company: "Legato Networks · Remote", detail: "A colleague introduced me to Dmitry Dergunov at Legato Networks, a U.S. company. After a four-hour, face-to-face interview, he selected me for a remote role while I was in Bangladesh. I worked on musician discovery and collaboration features. In March 2026, the team paused development and my role ended.", person: { label: "Interviewed by", name: "Dmitry Dergunov", url: "https://www.linkedin.com/in/dmitry-d-5a21161b6/" } },
  { date: "Dec 2025 – Present", role: "Product Engineer", company: "KavooGo · Remote", source: "Upwork", detail: "Own reward and payout correctness across campaign budgets, user balances, survey completion, and mobile money settlement." },
  { date: "Apr 2026 – Jul 2026 · 4 months", role: "Full Stack Mobile Engineer", company: "SRKAN · Canada · Remote", source: "Upwork", detail: "Built mobile and backend features for an offline-first devotional platform, including local reading and audio, reminders, donation integrations, and admin workflows." },
  { date: "Jun 2026 – Jul 2026 · 2 months", role: "Bug Fixer · Mid-Level Full Stack Developer", company: "PoolRev · United States · Remote", source: "Upwork", detail: "Joined a live multi-tenant pool-service platform to repair billing state, tenant access boundaries, refunds, and field operations. Validated fixes against sitemap specifications and multi-phase simulators." },
  { date: "Jun 2026 – Present", role: "Product Engineer · Contract", company: "JetExpress · United States · Remote", source: "Upwork", detail: "Building booking and operations workflows where trips, seats, payments, tickets, and passenger communication must remain consistent under concurrency." },
];

export default function About() {
  return (
    <>
      <section className="page about-page">
        <div className="wrap">
          <div className="about-intro">
            <div className="about-intro-copy">
              <p className="eyebrow">About</p>
              <h1>About me</h1>
              <p className="about-intro-lede">I’m Mashrafi Ahnam Shafin, a product engineer working across mobile apps, APIs, and operational systems.</p>
              <p className="about-intro-story">I studied Mathematics before moving into software engineering. Since starting as a web development intern in 2023, I’ve worked across websites, mobile apps, backend services, and operations.</p>
              <div className="about-intro-footer">
                <Link to="/products">See my work <span aria-hidden="true">↗</span></Link>
                <span>Apps · Engineering · Operations</span>
              </div>
            </div>
            <div className="about-photo-story" aria-label="Moments from Mashrafi’s engineering journey">
              <figure className="about-photo about-photo-main">
                <img src="/about1.jpg" alt="Mashrafi at a Programming Hero community event" />
                <figcaption>Programming Hero community</figcaption>
              </figure>
              <figure className="about-photo about-photo-stage">
                <img src="/about3.jpg" alt="Mashrafi speaking at a community event" />
                <figcaption>Speaking at a community event</figcaption>
              </figure>
              <p className="about-photo-note"><span>2023 → now</span> From an internship to product engineering.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="about-origin-story">
        <div className="wrap about-origin-grid">
          <div>
            <p className="eyebrow">How I got into software</p>
            <h2>Mathematics led me to programming.</h2>
          </div>
          <div className="about-origin-copy">
            <p>I studied Mathematics at Jagannath University. C programming, data structures, and algorithms were part of my studies, and working through them made me curious about how software is built.</p>
            <p>During the COVID lockdown, I wanted to keep learning, so I studied Python online and made a few games. I liked that programming brought logic and creativity together: solving a clear problem, then making something that worked.</p>
            <p>That interest is what led me to choose software engineering and look for my first development role.</p>
            <p className="about-education"><strong>Education</strong><span>Bachelor’s in Mathematics · Jagannath University</span></p>
          </div>
        </div>
      </section>

      <section className="career-section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Experience</p>
            <h2>Career experience</h2>
            <p className="lede">From my first internship to contract and remote roles. <a href="https://www.upwork.com/freelancers/~0162ee796651f12a34" target="_blank" rel="noreferrer">View my Upwork profile ↗</a></p>
          </div>
          <div className="career-timeline">
            {career.map((item) => (
              <article className="career-entry" key={`${item.company}-${item.role}`}>
                <p className="career-date">{item.date}</p>
                <div>
                  <h3>{item.role}</h3>
                  <p className="career-company">{item.company}{item.source && <span className="career-source">{item.source} contract</span>}</p>
                  <p>{item.detail}</p>
                  {item.person && <p className="career-person">{item.person.label}: <a href={item.person.url} target="_blank" rel="noreferrer">{item.person.name} ↗</a></p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="cred about-cred">
        <div className="wrap">
          <p className="eyebrow">How I work</p>
          <h2>Work across apps and systems</h2>
          <div className="cred-grid">
            <div className="cred-item"><strong>Mobile and backend</strong><span>Systems designed across the app and the services it depends on.</span></div>
            <div className="cred-item"><strong>From idea to production</strong><span>Product decisions, implementation, launch, and follow-through.</span></div>
            <div className="cred-item"><strong>Multiple domains</strong><span>Booking, payments, discovery, content, and rewards.</span></div>
            <div className="cred-item"><strong>Founder collaboration</strong><span>Direct partnership to turn uncertainty into buildable decisions.</span></div>
          </div>
        </div>
      </section>
    </>
  );
}

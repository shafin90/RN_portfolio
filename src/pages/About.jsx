import { Link } from "react-router-dom";

const career = [
  { date: "Nov 2023 – Jan 2024 · 3 months", role: "Web Developer Intern", company: "Hygwell · India", detail: "This was my first engineering role. I worked mainly on web development, building the Hygwell company website and other websites with React and responsive interfaces. It taught me how to turn a design into working pages as part of a team.", person: { label: "Internship supervisor", name: "Chakri Muthyala", url: "https://www.linkedin.com/in/chakri-cv/" } },
  { date: "Feb 2024 – Jul 2024 · 6 months", role: "Full Stack Developer · Contract", company: "Hygwell · India", detail: "After the internship, I received a separate six-month contract at Hygwell. I worked on an AI product from design through development, using React, Node.js, Express, and MongoDB. We presented demos to the founders while seeking funding, but the product never launched and the startup later closed." },
  { date: "Jul 2024 – Oct 2025 · 1 year 4 months", role: "Full Stack Mobile Engineer · Contract", company: "Govihari", detail: "After Hygwell, Chakri brought me onto Govihari through a separate contract. I worked on its mobile booking app and supporting services, covering trip discovery, passenger details, add-on pricing, payment, booking history, and ticket generation. The project was delivered and is awaiting its live release.", person: { label: "Contract with", name: "Chakri Muthyala", url: "https://www.linkedin.com/in/chakri-cv/" } },
  { date: "Jul 2025 – Mar 2026 · 9 months", role: "Full Stack Developer", company: "Legato Networks · Remote", detail: "A colleague introduced me to Dmitry Dergunov at Legato Networks, a U.S. company. After a four-hour, face-to-face interview, he selected me for a remote role while I was in Bangladesh. I worked on musician discovery and collaboration features. In March 2026, the team paused development and my role ended.", person: { label: "Interviewed by", name: "Dmitry Dergunov", url: "https://www.linkedin.com/in/dmitry-d-5a21161b6/" } },
  { date: "Dec 2025 – Present", role: "Product Engineer", company: "KavooGo · Remote", source: "Upwork", detail: "While I was still working with Legato, an Upwork message from Moussa Dao led to a contract with KavooGo in December 2025. I joined an ongoing campaign and rewards platform, working on the path from survey or video completion to reward, wallet balance, and mobile-money payout. The work is still active, so I continue to handle changing requirements and make sure campaign budgets and participant balances stay connected.", person: { label: "Upwork contact", name: "Moussa Dao", url: "https://www.linkedin.com/in/moussadao/" } },
  { date: "Apr 2026 – Jun 2026 · 3 months", role: "Full Stack Mobile Engineer", company: "SRKAN · Canada · Remote", source: "Upwork", detail: "In April 2026, Amitoj Singh brought me into a three-month SRKAN contract through Upwork. I worked on the mobile app and backend for a devotional platform, including offline reading and audio, reminders, donations, and admin workflows. The project let me work across both the experience people use and the services that support it.", person: { label: "Contract via", name: "Amitoj Singh", url: "https://www.linkedin.com/in/singh-amitoj/" } },
  { date: "Jun 2026 · 1 month", role: "Bug Fixer · Mid-Level Full Stack Developer", company: "PoolRev · United States · Remote", source: "Upwork", detail: "In June, James contracted me through Upwork for a short bug-fixing engagement on PoolRev, a live multi-tenant pool-service platform. I focused on billing states, tenant access, refunds, and field operations, then checked the changes against sitemap specifications and multi-phase simulators. Because the system was already in use, the job was to fix specific problems without disturbing surrounding workflows." },
  { date: "Jun 2026 – Present", role: "Product Engineer · Contract", company: "JetExpress · United States · Remote", source: "Upwork", detail: "Moussa Dao also brought me into JetExpress through Upwork in June 2026, and this contract is ongoing. I work across the public website, passenger app, staff app, backOffice, and backend for a transport system that handles bus bookings and parcel delivery. My focus is keeping trips and fleet data shared while booking, payment, ticket, boarding, and parcel-custody rules remain distinct and consistent.", person: { label: "Upwork contact", name: "Moussa Dao", url: "https://www.linkedin.com/in/moussadao/" } },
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
            <h2>From mathematics to software engineering.</h2>
          </div>
          <div className="about-origin-copy">
            <p>When I started studying Mathematics at Jagannath University, I did not expect it to lead me into software engineering. C programming, data structures, and algorithms were part of my studies. I enjoyed working through them and became curious about how code could turn an idea into something people could use.</p>
            <p>During the COVID lockdown, I wanted to keep learning beyond my classes. I studied Python online and made a few games. That was when programming started to feel like a fit: logic helped me work through a problem, and creativity let me build something from the solution.</p>
            <p>I decided to pursue software development, and in November 2023 I joined Hygwell as a web development intern. That first role gave me a way to take what I had learned on my own and use it on real websites with a team.</p>
            <p className="about-education"><strong>Education</strong><span>Bachelor’s in Mathematics · Jagannath University</span></p>
          </div>
        </div>
      </section>
      <section className="about-focus">
        <div className="wrap">
          <p className="eyebrow">What I pay attention to</p>
          <div className="about-focus-grid">
            <article><span>01</span><div><h3>Cost optimization</h3><p>Estimate build and operating costs per workflow, and avoid spend without a clear business reason.</p></div></article>
            <article><span>02</span><div><h3>Security</h3><p>Set trust boundaries and protect sensitive data and operations at every system edge.</p></div></article>
            <article><span>03</span><div><h3>User psychology</h3><p>Understand target users’ goals, habits, and friction before choosing flows or features.</p></div></article>
            <article><span>04</span><div><h3>Business impact</h3><p>Prioritize work by the result it should create for customers and the business.</p></div></article>
          </div>
        </div>
      </section>

      <section className="career-section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Experience</p>
            <h2>Career experience</h2>
            <p className="lede">From my first internship to contract and remote roles.</p>
            <div className="about-profile-links">
              <a className="about-upwork-link" href="https://www.upwork.com/freelancers/~0162ee796651f12a34" target="_blank" rel="noreferrer" aria-label="View my Top Rated Upwork profile">
                <span className="about-upwork-brand">UPWORK</span>
                <span className="about-upwork-copy"><strong>Top Rated</strong><small>View my freelancer profile</small></span>
                <span className="about-upwork-arrow" aria-hidden="true">↗</span>
              </a>
              <a className="about-github-link" href="https://github.com/shafin90" target="_blank" rel="noreferrer" aria-label="View my GitHub profile">
                <span className="about-github-brand">GITHUB</span>
                <span className="about-upwork-copy"><strong>Code profile</strong><small>Repositories and activity</small></span>
                <span className="about-upwork-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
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
    </>
  );
}

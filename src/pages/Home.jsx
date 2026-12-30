import { Link } from "react-router-dom";

function ArrowIcon({ direction = "right" }) {
  const paths = {
    right: "M5 12h14M13 6l6 6-6 6",
    down: "M12 5v14m-7-7 7 7 7-7",
    northeast: "M7 17 17 7M7 7h10v10",
  };
  return <svg className="home-arrow-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={paths[direction]} /></svg>;
}

const featuredProducts = [
  {
    slug: "jetexpress",
    company: "JetExpress",
    stage: "Live",
    title: "Bus booking and parcel delivery",
    summary: "Passengers book seats, staff verify tickets, and operators manage bus and parcel operations in one system.",
    decisions: [
      "Keep ticket bookings and parcel shipments separate, while sharing trips and vehicles.",
      "Verify payment, tenant access, and seat capacity on the server before confirming bookings.",
    ],
    tags: ["Bookings", "Operations"],
  },
  {
    slug: "govihari",
    company: "Govihari",
    stage: "Delivered · awaiting release",
    title: "River-boat booking and boarding tickets",
    summary: "A mobile app for choosing a boat, paying for seats, and getting a boarding ticket.",
    decisions: [
      "Let travelers book as guests and retrieve tickets with a phone number and booking reference.",
      "Recalculate fares and verify captured payment on the server before confirming a booking.",
    ],
    tags: ["Payments", "Booking"],
  },
  {
    slug: "srkan",
    company: "SRKAN",
    stage: "Live",
    title: "Devotional reading, audio, and donations",
    summary: "Mobile and admin tools for Shabad Jaap, audio, schedules, streams, and donations.",
    decisions: [
      "Keep downloaded scripture and audio available offline, with reminders scheduled on-device.",
      "Separate provider-confirmed donations from receipt uploads that need admin review.",
    ],
    tags: ["Offline", "Mobile"],
  },
];

const recommendations = [
  {
    name: "Zach Petty",
    role: "Founder · Legato Networks",
    context: "Senior colleague · Worked together Jul 2025–Mar 2026",
    image: "/zach-petty.jpg",
    url: "https://www.linkedin.com/in/zach-petty-786224187/",
    date: "Apr 2, 2026",
    quote: "Mashrafi Ahnam Shafin has consistently shown up with professionalism, clarity, and a strong willingness to grow. He communicates thoughtfully, comes prepared, and contributes meaningful feedback, even in broader product and pitch discussions. What stands out most is his attitude: reliable, respectful, and genuinely invested in doing great work and improving every day. He’s been a pleasure to work with, and I’d highly recommend connecting with him. Happy to make an introduction if helpful.",
  },
  {
    name: "Dmitry Dergunov",
    role: "CTO · Legato Networks",
    context: "Direct manager · Worked together Jul 2025–Mar 2026",
    image: "/dmitry-dergunov.jpg",
    url: "https://www.linkedin.com/in/dmitry-d-5a21161b6/",
    date: "Mar 28, 2026",
    quote: "Shafin worked with our team on maintaining and improving parts of the application. He was particularly helpful in monitoring issues through Sentry and addressing smaller bugs, which contributed to keeping the product stable on a day-to-day basis. He is detail-oriented when working on clearly defined tasks and is able to follow through on fixes efficiently. He can continue to grow with the right structure and support.",
  },
  {
    name: "Chakri Muthyala",
    role: "Founder · Govihari",
    context: "Direct manager & mentor · Worked together Jul 2024–Oct 2025",
    image: null,
    url: "https://www.linkedin.com/in/chakri-cv/",
    date: "Oct 1, 2025",
    quote: "I’ve worked with Shafin for almost two years, starting from his internship and later on a full-time contract roles. Over this time, I’ve seen him grow into a reliable and skilled developer who can take on challenges with confidence. He’s proactive, communicates clearly, and always delivers quality work. I’d definitely recommend him to anyone looking for a dedicated and talented developer.",
  },
  {
    name: "Amitoj Singh",
    role: "SRKAN",
    context: "Project collaborator · Worked together Apr–Jul 2026",
    image: "/amitoj-singh.jpg",
    url: "https://www.linkedin.com/in/singh-amitoj/",
    date: "LinkedIn recommendation",
    quote: "Mashrafi delivered excellent work and was great to collaborate with. He communicated clearly, took ownership of challenges, and consistently focused on quality. The project was completed successfully, and I would happily hire him again for future work.",
  },
];

const engineeringFocus = [
  { title: "Cost optimization", detail: "Estimate development and per-operation running costs before choosing an approach. Avoid infrastructure or complexity without clear business value." },
  { title: "Security", detail: "Protect identity, permissions, sensitive data, and integrations at each boundary. Include security in the design from the start." },
  { title: "User psychology", detail: "Understand the target user’s goals, habits, and hesitation. Use that to shape the steps, information, and defaults in a workflow." },
  { title: "Business impact", detail: "Prioritize work by its intended effect on users and the business, then define a signal to review after release." },
];

export const products = [
  ...featuredProducts.map((product) => ({ ...product, desc: product.summary, label: product.company, image: null })),
  { slug: "legato", company: "Legato Networks", stage: "Live", title: "Musician discovery, groups, and chat", desc: "Musicians find people nearby, connect through groups, and message each other.", label: "Legato Networks", image: null, tags: ["Discovery", "Realtime"] },
  { slug: "kavoogo", company: "KavooGo", stage: "Ongoing", title: "Campaign activities, rewards, and payouts", desc: "Participants complete surveys and videos, earn rewards, and request mobile-money payouts.", label: "KavooGo", image: null, tags: ["Campaigns", "Payouts"] },
];

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="wrap home-hero-grid">
          <div className="home-hero-copy">
            <p className="eyebrow">Product engineer · Mobile, backend &amp; systems</p>
            <h1>I work across the whole system.</h1>
            <p className="home-hero-lede">From requirements and architecture to apps, APIs, data, integrations, and operations, I take ownership of the whole system. I calculate each workflow’s build and running costs to avoid unnecessary spend, design security into every boundary, shape decisions around target users’ goals and behavior, and prioritize by business impact.</p>
            <div className="home-hero-actions">
              <a className="home-text-link" href="#selected-work">See my work <ArrowIcon direction="down" /></a>
            </div>
            <div className="home-hero-proof" aria-label="Engineering priorities">
              <span>Cost optimization</span><i aria-hidden="true" /><span>Security</span><i aria-hidden="true" /><span>User psychology</span><i aria-hidden="true" /><span>Business impact</span>
            </div>
          </div>
          <figure className="home-hero-portrait">
            <img src="/portrait.jpg" alt="Mashrafi Ahnam Shafin" />
            <figcaption><span className="home-status-dot" /> Mobile, backend, and operations</figcaption>
          </figure>
        </div>
      </section>

      <section className="home-proof">
        <div className="wrap">
          <div className="home-section-top">
            <div><p className="eyebrow">Recommendations</p><h2>Feedback from people I’ve worked with</h2></div>
            <a className="upwork-badge" href="https://www.upwork.com/freelancers/~0162ee796651f12a34" target="_blank" rel="noreferrer"><span className="upwork-mark">U</span><span><strong>Top Rated</strong><small>Upwork freelancer</small></span><ArrowIcon direction="northeast" /></a>
          </div>
          <div className="home-recommendation-grid">
            {recommendations.map((item) => (
              <blockquote className="home-recommendation" key={item.name}>
                <p>“{item.quote}”</p>
                <footer>
                  {item.image ? <img src={item.image} alt="" loading="lazy" /> : <span className="recommendation-avatar" aria-hidden="true">CM</span>}
                  <span className="home-recommendation-byline"><a href={item.url} target="_blank" rel="noreferrer">{item.name}<ArrowIcon direction="northeast" /></a><small>{item.role}</small><small>{item.context}</small></span>
                </footer>
                <time className="home-recommendation-date">{item.date}</time>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="home-work" id="selected-work">
        <div className="wrap">
          <div className="home-section-top">
            <div><p className="eyebrow">Work</p><h2>Systems I’ve worked on</h2></div>
            <Link to="/products" className="home-text-link">Browse all work <ArrowIcon direction="northeast" /></Link>
          </div>
          <div className="home-case-grid">
            {featuredProducts.map((product, index) => (
              <article className="home-case-card" key={product.slug}>
                <div className="home-case-top"><span>0{index + 1}</span><span className="home-case-status">{product.stage}</span></div>
                <div className="home-case-summary">
                  <p className="eyebrow">{product.company}</p>
                  <h3>{product.title}</h3>
                  <p className="home-case-problem">{product.summary}</p>
                </div>
                <div className="home-case-info">
                  <div className="home-case-decision">
                    <span>Key decisions</span>
                    <ol>{product.decisions.map((decision) => <li key={decision}>{decision}</li>)}</ol>
                  </div>
                </div>
                <Link className="home-case-link" to={"/products/" + product.slug}>Read the case study <ArrowIcon /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-focus">
        <div className="wrap">
          <div className="home-focus-heading">
            <p className="eyebrow">Engineering priorities</p>
            <h2>How I make system decisions</h2>
            <p className="lede">I use these four checks to keep the system useful, secure, and within the cost the business can support.</p>
          </div>
          <div className="home-focus-grid">
            {engineeringFocus.map((item, index) => (
              <article key={item.title}>
                <span className="home-focus-number">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}

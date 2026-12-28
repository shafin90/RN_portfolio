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
    title: "Passenger trips and parcel delivery",
    summary: "A transport platform for booking seats and moving parcels across shared routes.",
    decisions: [
      "Keep ticket bookings and parcel shipments separate, while sharing trips and vehicles.",
      "Verify payment, tenant access, and seat capacity on the server before confirming bookings.",
    ],
    tags: ["Bookings", "Operations"],
  },
  {
    slug: "govihari",
    company: "Govihari",
    stage: "Delivered",
    title: "Boat tickets on the Godavari",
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
    stage: "Delivered",
    title: "A devotional app for daily practice",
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

export const products = [
  ...featuredProducts.map((product) => ({ ...product, desc: product.summary, label: product.company, image: null })),
  { slug: "legato", company: "Legato Networks", title: "Help musicians find the right people nearby.", desc: "Discovery, social connections, groups, and chat for musicians.", label: "Legato Networks", image: null, tags: ["Discovery", "Realtime"] },
  { slug: "kavoogo", company: "KavooGo", title: "Campaigns, rewards, and payout accounting", desc: "An ongoing mobility product centered on campaign activity, reward accounting, and payment flows.", label: "KavooGo", image: null, tags: ["Campaigns", "Payouts"] },
];

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="wrap home-hero-grid">
          <div className="home-hero-copy">
            <p className="eyebrow">Product engineer · Founders &amp; small teams</p>
            <h1>I build secure products that scale</h1>
            <p className="home-hero-lede">I turn business priorities and user behavior into product decisions. From architecture through production, I build security in, optimize operating costs as products grow, and measure outcomes against adoption and profitability.</p>
            <div className="home-hero-actions">
              <Link className="btn btn-primary" to="/contact">Talk about your product <ArrowIcon /></Link>
              <a className="home-text-link" href="#selected-work">Explore selected work <ArrowIcon direction="down" /></a>
            </div>
            <div className="home-hero-proof" aria-label="Focus areas">
              <span>Payments</span><i aria-hidden="true" /><span>Bookings</span><i aria-hidden="true" /><span>Operational workflows</span>
            </div>
          </div>
          <figure className="home-hero-portrait">
            <img src="/portrait.jpg" alt="Mashrafi Ahnam Shafin" />
            <figcaption><span className="home-status-dot" /> Product decisions through production</figcaption>
          </figure>
        </div>
      </section>

      <section className="home-work" id="selected-work">
        <div className="wrap">
          <div className="home-section-top">
            <div><p className="eyebrow">Selected work</p><h2>Built for real work.</h2></div>
            <Link to="/products" className="home-text-link">All product case studies <ArrowIcon direction="northeast" /></Link>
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
                    <ul>{product.decisions.map((decision) => <li key={decision}>{decision}</li>)}</ul>
                  </div>
                </div>
                <Link className="home-case-link" to={"/products/" + product.slug}>Read the case study <ArrowIcon /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-proof">
        <div className="wrap">
          <div className="home-section-top">
            <div><p className="eyebrow">Recommendations</p><h2>Good work is a team effort.</h2></div>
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

    </>
  );
}

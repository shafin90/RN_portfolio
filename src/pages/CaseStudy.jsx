import { Fragment } from "react";
import { Link, useParams } from "react-router-dom";
import cases from "../data/caseStudies.js";

function RichText({ text }) {
  const parts = String(text ?? "").split(/(\*\*[^*]+\*\*|==[^=]+==)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("==") && part.endsWith("==")) {
      return <mark className="case-mark" key={index}>{part.slice(2, -2)}</mark>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function linkType(label) {
  const value = label.toLowerCase();
  if (value.includes("google play")) return "Android app · Google Play";
  if (value.includes("app store")) return "iPhone & iPad app · App Store";
  if (value.includes("website")) return "Website";
  if (value.includes("backoffice")) return "Operator web dashboard";
  if (value.includes("walkthrough")) return "Walkthrough video";
  return "Related link";
}

function linkAction(label) {
  const value = label.toLowerCase();
  if (value.includes("google play")) return "View on Google Play";
  if (value.includes("app store")) return "View on the App Store";
  if (value.includes("website")) return "Visit the website";
  if (value.includes("backoffice")) return "Open the dashboard";
  if (value.includes("walkthrough")) return "Watch the walkthrough";
  return "Open product link";
}

function parseNumberedPoint(value) {
  const text = String(value ?? "");
  const match = text.match(/^\s*(\d+)[.)]\s+(.*)$/s);
  return match ? { number: Number(match[1]), text: match[2] } : { number: null, text };
}

export default function CaseStudy() {
  const { slug } = useParams();
  const item = cases.find((entry) => entry.slug === slug);

  if (!item) {
    return (
      <section className="page">
        <div className="wrap">
          <p className="eyebrow">Case study not found</p>
          <h1>This project isn’t here.</h1>
          <p className="see-all"><Link to="/products">← All products</Link></p>
        </div>
      </section>
    );
  }

  const sections = item.sections || [];
  const overview = sections.find((section) => section.title === "Product overview");
  const problem = sections.find((section) => section.title === "The problem");
  const decisions = sections.find((section) => section.title === "Product decisions");
  const results = sections.find((section) => section.title === "Results & business impact");
  const story = [
    ...(overview?.paragraphs || []),
    ...(problem?.paragraphs || []),
    ...(decisions?.decisions || []).map((decision) => [decision.decision, decision.impact].filter(Boolean).join(" ")),
    ...(results?.paragraphs || []),
  ].filter(Boolean);
  let decisionNumber = 0;

  return (
    <article className="case-study case-story">
      <div className="wrap">
        <header className="case-story-header">
          <p className="eyebrow">{item.company} · {item.role}{item.period ? ` · ${item.period}` : ""}</p>
          <h1 className="section-title">{item.detailTitle}</h1>
          <p className="lede case-study-lede">{item.excerpt}</p>
        </header>

        {item.productLinks?.length > 0 && (
          <section className="case-product-resources" aria-label="Work links">
            <p className="eyebrow">Available links</p>
            <nav className="case-product-links case-product-link-cards" aria-label={`${item.company} links`}>
              {item.productLinks.map((link) => (
                <a href={link.url} key={link.url} target="_blank" rel="noreferrer">
                  <span className="case-product-link-kind">{linkType(link.label)}</span>
                  <strong>{link.label}</strong>
                  <span className="case-product-link-open">{linkAction(link.label)}<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg></span>
                </a>
              ))}
            </nav>
          </section>
        )}

        {item.storySections?.length ? (
          <div className={`case-story-sections ${item.storySections.some((section) => section.decisions?.length) ? "has-decision-cards" : ""}`}>
            {item.storySections.map((section, sectionIndex) => {
              if (section.decisions?.length) {
                return (
                  <section className="case-story-section case-decision-section" key={section.title}>
                    <div className="case-decision-section-head">
                      <span className="case-decision-section-number">{String(sectionIndex + 1).padStart(2, "0")}</span>
                      <div>
                        <h2>{section.title}</h2>
                        {section.intro && <p className="case-story-section-intro"><RichText text={section.intro} /></p>}
                      </div>
                    </div>
                    <div className="case-decision-grid">
                      {section.decisions.map((decision) => {
                        decisionNumber += 1;
                        return (
                          <article className="case-decision-card" key={decision.title}>
                            <div className="case-decision-card-kicker">
                              <span>Decision {String(decisionNumber).padStart(2, "0")}</span>
                              <span>System design</span>
                            </div>
                            <h3>{decision.title}</h3>
                            <dl className="case-decision-fields">
                              <div className="case-decision-field case-decision-problem">
                                <dt>Business problem</dt>
                                <dd><RichText text={decision.problem} /></dd>
                              </div>
                              <div className="case-decision-field case-decision-call">
                                <dt>My decision</dt>
                                <dd><RichText text={decision.decision} /></dd>
                              </div>
                              <div className="case-decision-field">
                                <dt>Trade-off</dt>
                                <dd><RichText text={decision.tradeoff} /></dd>
                              </div>
                              <div className="case-decision-field">
                                <dt>Business impact</dt>
                                <dd><RichText text={decision.impact} /></dd>
                              </div>
                              <div className="case-decision-field case-decision-security">
                                <dt>Security boundary</dt>
                                <dd><RichText text={decision.security} /></dd>
                              </div>
                            </dl>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                );
              }
              const points = section.bullets.map(parseNumberedPoint);
              const numbered = points.some((point) => point.number !== null);
              const List = numbered ? "ol" : "ul";
              return (
                <section className="case-story-section" key={section.title}>
                  <h2>{section.title}</h2>
                  {section.intro && <p className="case-story-section-intro"><RichText text={section.intro} /></p>}
                  <List>
                    {points.map((point, index) => (
                      <li key={index} value={numbered ? point.number ?? undefined : undefined}>
                        <RichText text={point.text} />
                      </li>
                    ))}
                  </List>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="case-story-prose">
            {story.map((paragraph, index) => <p key={index}><RichText text={paragraph} /></p>)}
          </div>
        )}

        {item.storyClosing && (
          <aside className="case-story-closing">
            <p className="eyebrow">What the architecture protects</p>
            <p>{item.storyClosing}</p>
          </aside>
        )}

        <p className="case-story-back"><Link to="/products">← All work</Link></p>
      </div>
    </article>
  );
}

import { Link } from "react-router-dom";
import { products } from "../pages/Home";

export default function CaseStudiesIndex() {
  return (
    <section className="page products-page" id="case-studies">
      <div className="wrap">
        <div className="page-head">
          <p className="eyebrow">Work</p>
          <h1>My work</h1>
          <p className="lede">Systems I’ve worked on, from bus bookings and boat tickets to musician discovery, devotional content, and campaign rewards.</p>
        </div>
        <ul className="post-list product-list">
          {products.map((p) => (
            <li key={p.slug}>
              <Link to={`/products/${p.slug}`}>
                <time>{p.company}</time>
                <h2>{p.title}</h2>
                <p>{p.desc}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

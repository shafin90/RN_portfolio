import { Link } from "react-router-dom";
import { products } from "../pages/Home";

export default function CaseStudiesIndex() {
  return (
    <section className="page products-page" id="case-studies">
      <div className="wrap">
        <div className="page-head">
          <p className="eyebrow">Products</p>
          <h1>Selected projects</h1>
          <p className="lede">Products I helped build and improve, including mobile apps, backend services, and operations tools.</p>
        </div>
        <ul className="post-list product-list">
          {products.map((p) => (
            <li key={p.slug}>
              <Link to={`/products/${p.slug}`}>
                <time>{p.company} · Product case study</time>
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

import { testimonials } from '../data/siteData.js';

export default function Testimonials() {
  return (
    <section className="section darker">
      <div className="sectionHead center"><span>Success Stories</span><h2>Real Smiles, Real<br/>Transformations</h2><p>See the life-changing results our patients experience every day.</p></div>
      <div className="cards three">
        {testimonials.map((item) => (
          <article className="review" key={item.name}>
            <b className="quote">99</b><div className="stars">★★★★★</div>
            <p>“{item.quote}”</p>
            <div className="reviewer"><img src={item.image} alt={item.name}/><span><h4>{item.name}</h4><small>{item.role}</small></span></div>
          </article>
        ))}
      </div>
    </section>
  );
}

import { pricing } from '../data/siteData.js';

export default function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="sectionHead center"><h2>Expert Guidance for Healthy Smiles</h2><p>Transparent pricing for our most popular root canal services.</p></div>
      <div className="priceTable"><div className="row head"><span>Treatment</span><span>Starting From</span></div>{pricing.map(([a,b,c]) => <div className="row" key={a}><span><b>{a}</b><small>{b}</small></span><strong>{c}</strong></div>)}</div>
      <small className="note">*Prices may vary based on case complexity and clinic location.</small>
    </section>
  );
}

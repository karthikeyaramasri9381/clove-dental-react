import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../data/siteData.js';

export default function FAQ() {
  const [active, setActive] = useState(0);
  return (
    <section className="section faq"><h2>Frequently Asked Questions</h2>{faqs.map(([q,a], i) => <div className="faqItem" key={q}><button onClick={() => setActive(active === i ? -1 : i)}>{q}<ChevronDown /></button>{active === i && <p>{a}</p>}</div>)}</section>
  );
}

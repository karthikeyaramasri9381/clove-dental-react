import { ShieldCheck, PlayCircle } from 'lucide-react';
import d4 from '../assets/4.png';
import d2 from '../assets/2.png';
import d3 from '../assets/3.png';
import d1 from '../assets/1.png';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="heroText">
        <span className="pill">#1 Dental Network in India</span>
        <h1>Your Smile,<br/><strong>Our Passion.</strong></h1>
        <p>Advanced dental care with safety, precision, and compassion. Experience world-class dentistry with state-of-the-art technology.</p>
        <div className="actions">
          <a className="primary" href="#pricing">Book Consultation</a>
          <a className="secondary" href="#safety"><PlayCircle size={18}/> How we work</a>
        </div>
        <div className="trusted"><span className="avatarGroup"><img src={d2} alt="Patient"/><img src={d3} alt="Patient"/><img src={d1} alt="Patient"/></span> Trusted by <b>10,000+</b> happy patients</div>
      </div>
      <div className="doctorCard">
        <img src={d4} alt="Smiling dentist holding dental tools" />
        <div className="safeBadge"><ShieldCheck size={18}/><span><b>Certified Safe</b><br/>100% Sterilized Equipment</span></div>
      </div>
    </section>
  );
}

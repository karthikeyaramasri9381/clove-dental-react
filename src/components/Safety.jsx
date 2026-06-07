import { CheckCircle, Play } from 'lucide-react';
import scannerImg from '../assets/safety-scanner.png';

export default function Safety() {
  return (
    <section className="section split" id="safety">
      <div className="videoBox"><img src={scannerImg} alt="Advanced dental 3D scanner"/><button><Play fill="currentColor"/></button><div className="stats"><b>10x</b><small>Safer</small><b>45°</b><small>Avg Tilt</small></div></div>
      <div><h2>Safety, Precision, and Innovation</h2><p>We employ 4-step sterilization protocols and use AI-assisted diagnostics to ensure 100% precision in every treatment.</p>
        {['Advanced Sterilization','3D Imaging Technology','Painless Procedures'].map(x => <p className="check" key={x}><CheckCircle size={18}/> <span><b>{x}</b><br/><small>Hospital-grade safety and comfort.</small></span></p>)}
      </div>
    </section>
  );
}

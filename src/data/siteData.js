import standardImg from '../assets/standard-rct.png';
import laserImg from '../assets/laser-rct.png';
import retreatmentImg from '../assets/retreatment-rct.png';
import priyaImg from '../assets/priya.png';
import rahulImg from '../assets/rahul.png';
import anjaliImg from '../assets/anjali.png';

export const treatments = [
  {
    icon: '🦷',
    title: 'Standard RCT',
    image: standardImg,
    text: 'Effective treatment for infected pulp using traditional, proven methods ensuring long-term tooth survival.'
  },
  {
    icon: '☀',
    title: 'Laser RCT',
    image: laserImg,
    text: 'Advanced precision with laser technology designed to reduce bacteria and accelerate healing time.'
  },
  {
    icon: '🛡',
    title: 'Re-Treatment RCT',
    image: retreatmentImg,
    text: 'Expert care for previously treated teeth that have not healed properly or have developed new issues.'
  }
];

export const testimonials = [
  { name: 'Priya Sharma', role: 'Laser RCT Patient', image: priyaImg, quote: 'I was terrified of the dentist, but Clove Dental changed everything. The laser RCT was painless and quick!' },
  { name: 'Rahul Verma', role: 'Implant Patient', image: rahulImg, quote: 'The precision and care taken during my implant procedure were outstanding. Highly recommended!' },
  { name: 'Anjali Gupta', role: 'Cosmetic Dentistry', image: anjaliImg, quote: 'My smile makeover is incredible. The doctors explained every step and made me feel so comfortable.' }
];

export const pricing = [
  ['Consultation', 'Initial checkup & X-ray analysis', '₹500'],
  ['Standard Root Canal', 'Single-sitting options available', '₹4,500'],
  ['Laser Root Canal', 'Advanced disinfection technology', '₹7,000'],
  ['Crown (Cap)', 'Ceramic / Zirconia options', '₹3,500']
];

export const faqs = [
  ['Is Root Canal treatment painful?', 'Modern anesthesia and precision tools make root canal treatment almost painless.'],
  ['How many visits are required?', 'Most cases finish in 1–2 visits depending on tooth condition and infection level.'],
  ['Do you accept insurance?', 'Yes, selected clinics support insurance and EMI options.']
];

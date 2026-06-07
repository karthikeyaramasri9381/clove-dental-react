import { MapPin, Search } from 'lucide-react';
import d6 from '../assets/6.png';

export default function Locations() {
  return (
    <section className="section" id="locations">
      <div className="sectionHead center"><h2>Find Us Across India</h2><p>Over 360+ Clinics nationwide. Healthcare near you.</p></div>
      <div className="map"><img src={d6} alt="Clinic locations map"/><div className="locator"><h4><MapPin size={16}/> Clinic Locator</h4><label><input placeholder="Enter city or pincode"/><Search size={15}/></label><p><b>Clove Dental - Connaught Place</b><br/>New Delhi, 1.2 km away</p><p><b>Clove Dental - Indiranagar</b><br/>Bengaluru, 4.2 km away</p><p><b>Clove Dental - Bandra West</b><br/>Mumbai, 3.1 km away</p></div></div>
    </section>
  );
}

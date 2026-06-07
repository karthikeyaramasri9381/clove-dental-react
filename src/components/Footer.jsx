import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer" id="contact"><div><h3><span>♡</span> Clove Dental</h3><p>India's largest dental network committed to providing world-class dental care with a human touch.</p></div><div><h4>Quick Links</h4><a>About Us</a><a>Our Doctors</a><a>Treatments</a><a>Blog</a></div><div><h4>Our Services</h4><a>Root Canal Treatment</a><a>Dental Implants</a><a>Teeth Whitening</a><a>Kids Dentistry</a></div><div><h4>Contact Us</h4><p><MapPin size={15}/> RX Thanna Tennis Stadium, NDL Complex, New Delhi</p><p><Phone size={15}/> +91-999-999-9999</p><p><Mail size={15}/> info@clovedental.in</p></div><small>© 2026 Clove Dental. All rights reserved.</small></footer>
  );
}

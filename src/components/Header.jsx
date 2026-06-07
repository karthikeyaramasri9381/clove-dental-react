import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <a className="logo" href="#top"><span>♡</span> Clove Dental</a>
      <nav className={open ? 'nav show' : 'nav'}>
        <a href="#treatments">Treatments</a>
        <a href="#locations">Locations</a>
        <a href="#contact">Contact</a>
        <a className="phone" href="tel:+919999999999"><Phone size={16}/> +91-999-999-9999</a>
      </nav>
      <a className="book desktop" href="#pricing">Book Appointment</a>
      <button className="menuBtn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

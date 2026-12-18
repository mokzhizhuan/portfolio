import React, { useState } from 'react';
import logo from '../../assets/logo.png';

const links = [
  ['intro', 'Home'], ['workexperience', 'Experience'], ['projects', 'Projects'],
  ['skills', 'Skills'], ['education', 'Education'], ['contact', 'Contact']
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="navbar shell" aria-label="Main navigation" onKeyDown={event => {
        if (event.key === 'Escape') setOpen(false);
      }}>
        <a className="brand" href="#intro" onClick={() => setOpen(false)}>
          <img src={logo} alt="" />
          <span>Mok Zhi Zhuan</span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <div id="main-menu" className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>)}
        </div>
      </nav>
    </header>
  );
}

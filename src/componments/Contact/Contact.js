import React, { useRef, useState } from 'react';
import { FaEnvelope, FaWhatsapp, FaMapMarkerAlt, FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef(null);
  const [status, setStatus] = useState('idle');
  const sendEmail = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      await emailjs.sendForm('service_pb57iws', 'template_8ne3kda', form.current, 'Nowiumqs2lFvbpHY-');
      form.current.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section shell">
      <div className="section-heading"><h2>Get in touch</h2><p>For professional opportunities, collaborations, or technical discussions.</p></div>
      <div className="contact-grid">
        <div className="panel contact-details">
          <h3>Contact information</h3>
          <a href="mailto:gamerdark@outlook.com"><FaEnvelope aria-hidden="true" /><span>gamerdark@outlook.com</span></a>
          <a href="https://wa.me/6593655121" target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden="true" /><span>WhatsApp · +65 9365 5121</span></a>
          <p><FaMapMarkerAlt aria-hidden="true" /><span>Singapore</span></p>
          <h3 className="social-heading">Find me online</h3>
          <a href="https://github.com/mokzhizhuan" target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> GitHub ↗</a>
          <a href="https://www.linkedin.com/in/mok-zhi-zhuan-a490b2163/" target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn ↗</a>
          <a href="https://www.facebook.com/neowolfyuri/" target="_blank" rel="noreferrer"><FaFacebook aria-hidden="true" /> Facebook ↗</a>
        </div>
        <form className="panel contact-form" ref={form} onSubmit={sendEmail}>
          <h3>Send a message</h3>
          <label htmlFor="name">Name</label><input id="name" name="your_name" type="text" autoComplete="name" required maxLength={120} placeholder="Your name" />
          <label htmlFor="email">Email</label><input id="email" name="your_email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
          <label htmlFor="msg">Message</label><textarea id="msg" name="message" rows={5} required maxLength={4000} placeholder="How can I help?" />
          <button type="submit" className="button primary" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
          <p role="status" className={'form-status ' + status}>{status === 'success' ? 'Thanks! Your message was sent.' : status === 'error' ? 'Unable to send your message. Please try again or contact me by email.' : ''}</p>
        </form>
      </div>
    </section>
  );
};
export default Contact;

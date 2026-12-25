import { ArrowUpRight, Facebook, Mail, Phone } from 'lucide-react';

const contacts = [
  { label: 'Phone', value: '+63 938 631 0854', href: 'tel:+639386310854', icon: Phone },
  { label: 'Email', value: 'princehermione.dev@gmail.com', href: 'mailto:princehermione.dev@gmail.com', icon: Mail },
  { label: 'Facebook', value: 'Prince Hermione', href: 'https://www.facebook.com/prince.hermione.73', icon: Facebook, external: true },
];

export default function ContactDetails() {
  return (
    <section id="contact" className="contact-details" aria-labelledby="contact-heading" tabIndex={-1}>
      <div className="contact-details-inner">
        <div>
          <p className="studio-eyebrow">Contact</p>
          <h2 id="contact-heading">Get in touch</h2>
        </div>
        <ul className="contact-details-list">
          {contacts.map(({ label, value, href, icon: Icon, external }) => (
            <li key={label}>
              <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
                <span className="contact-details-icon" aria-hidden="true"><Icon size={20} strokeWidth={1.6} /></span>
                <span className="contact-details-text"><small>{label}</small><strong>{value}</strong></span>
                <ArrowUpRight className="contact-details-arrow" size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

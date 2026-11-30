import { owner } from '../content/portfolio';
import { useI18n } from '../i18n';
import { Brand } from './Header';
import { Icon } from './Icon';

export function Contact() {
  const { t } = useI18n();
  const links = [
    { label: t('contactEmail'), text: owner.email, href: 'mailto:' + owner.email },
    { label: t('contactPhone'), text: owner.phone, href: 'tel:' + owner.tel },
    { label: 'GitHub', text: 'AdamP-Iot', href: owner.github },
    { label: 'LinkedIn', text: 'Adam Picka', href: owner.linkedin },
  ];
  return <section className="contact" id="kontakt" aria-labelledby="contact-title" tabIndex={-1}>
    <div className="shell">
      <header className="section-head" data-reveal>
        <h2 id="contact-title">{t('contactTitle')}</h2>
        <p className="section-note">{t('contactNote')}</p>
      </header>
      <address className="contact-list" data-reveal>
        {links.map(link => {
          const external = link.href.startsWith('https:');
          return <a key={link.href} className="contact-link" href={link.href} target={external ? '_blank' : undefined} rel={external ? 'me noopener' : undefined}>
            <small>{link.label}</small><strong>{link.text}</strong><Icon name={external ? 'external' : 'arrow'} size={20}/>
          </a>;
        })}
      </address>
      <div className="contact-files" data-reveal>
        <a className="button" href={owner.cv} download="Adam-Picka-CV.pdf"><Icon name="download" size={18}/>{t('contactCv')}</a>
      </div>
    </div>
  </section>;
}

export function Footer({ home = '#uvod' }: { home?: string }) {
  const { t } = useI18n();
  return <footer className="footer">
    <div className="shell footer-inner">
      <Brand href={home}/>
      <p>© 2026 Adam Picka.</p>
      <a className="text-link" href={owner.repository} target="_blank" rel="noopener"><Icon name="github" size={17}/>{t('footerSource')}</a>
    </div>
  </footer>;
}

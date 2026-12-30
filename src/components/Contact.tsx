import { owner } from '../content/portfolio';
import { useI18n } from '../i18n';
import { Brand } from './Header';
import { Scene } from './Scene';

export function Contact() {
  const { t } = useI18n();
  const links = [
    { label: t('contactEmail'), text: owner.email, href: 'mailto:' + owner.email },
    { label: t('contactPhone'), text: owner.phone, href: 'tel:' + owner.tel },
    { label: 'GitHub', text: 'AdamP-Iot', href: owner.github },
    { label: 'LinkedIn', text: 'Adam Picka', href: owner.linkedin },
  ];
  return <section className="contact" id="kontakt" aria-labelledby="contact-title" tabIndex={-1}>
    <Scene place="end"/>
    <div className="contact-text">
    <h2 id="contact-title">{t('contactTitle')}</h2>
    <address>
      <dl>{links.map(link => <div key={link.href}><dt>{link.label}</dt><dd><a href={link.href} rel={link.href.startsWith('https:') ? 'me noopener' : undefined}>{link.text}</a></dd></div>)}</dl>
    </address>
    </div>
  </section>;
}

export function Footer({ home = '#uvod' }: { home?: string }) {
  const { t } = useI18n();
  return <footer className="footer">
    <Brand href={home}/>
    <p>{t('footerNote')} <a href={owner.repository}>{t('footerSource')}</a></p>
  </footer>;
}

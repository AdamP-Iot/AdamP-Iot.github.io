import type { MouseEvent } from 'react';
import { cv, owner, projects, type Project } from '../content/portfolio';
import { useI18n, type UiKey } from '../i18n';
import { Giant } from './Giant';
import { Switches } from './Switches';

const sections: { id: string; label: UiKey }[] = [
  { id: 'projekty', label: 'navProjects' },
  { id: 'zivotopis', label: 'navCv' },
  { id: 'konicek', label: 'navHobby' },
  { id: 'kontakt', label: 'navContact' },
];

export const detailHref = (project: Project) => './projekty/' + project.id + '.html';
export type OpenProject = (project: Project, event: MouseEvent<HTMLAnchorElement>) => void;

export function Hero() {
  const { t } = useI18n();
  return <header className="screen" id="uvod">
    <p className="hello">{t('hello')}</p>
    <div className="menu">
      <nav aria-label={t('navLabel')}>{sections.map(section => <a key={section.id} href={'#' + section.id}>{t(section.label)}</a>)}</nav>
      <Switches/>
    </div>
    <h1><span className="unseen">{owner.name}</span><Giant text={owner.name}/></h1>
  </header>;
}

export function Projects({ onOpen }: { onOpen: OpenProject }) {
  const { t, p } = useI18n();
  return <section id="projekty" aria-label={t('navProjects')} tabIndex={-1}>
    {projects.map(project => <article className="row" key={project.id}>
      <h2><a href={detailHref(project)} onClick={event => onOpen(project, event)}>{p(project.name)}</a></h2>
      <div>
        <p>{p(project.text)}</p>
        <p className="soft">{p(project.info)}</p>
        <p className="links">
          {project.visit && <a href={project.visit.url} target="_blank" rel="noopener">{p(project.visit.label)}<span className="unseen"> ({t('newWindow')})</span></a>}
          <a href={detailHref(project)} onClick={event => onOpen(project, event)}>{p(project.more)}</a>
        </p>
      </div>
    </article>)}
  </section>;
}

export function Cv() {
  const { t, p } = useI18n();
  return <section className="row row-top" id="zivotopis" aria-labelledby="cv-title" tabIndex={-1}>
    <h2 id="cv-title">{t('cvTitle')}</h2>
    <div>
      <dl>{cv.map(item => <div key={item.where.cs}><dt>{p(item.when)}</dt><dd><strong>{p(item.where)}</strong>{p(item.what)}</dd></div>)}</dl>
      <p>{t('cvSkills')}</p>
      <p className="links"><a href={owner.cv}>{t('cvFile')}</a></p>
    </div>
  </section>;
}

export function Hobby() {
  const { t } = useI18n();
  return <section className="row" id="konicek" aria-labelledby="hobby-title" tabIndex={-1}>
    <h2 id="hobby-title">{t('hobbyTitle')}</h2>
    <div><p>{t('hobbySport')}</p><p>{t('hobbyWeb')}</p></div>
  </section>;
}

export function Contact() {
  const { lang, t } = useI18n();
  return <footer className="screen" id="kontakt" tabIndex={-1}>
    <address>
      <a href={'mailto:' + owner.email}>{owner.email}</a>
      <a href={'tel:' + owner.tel}>{owner.phone}</a>
      <a href={owner.github} rel="me noopener">GitHub</a>
      <a href={owner.linkedin} rel="me noopener">LinkedIn</a>
    </address>
    <h2><span className="unseen">{t('navContact')}</span><Giant text={lang === 'cs' ? 'Napiš mi' : 'Say hello'}/></h2>
  </footer>;
}

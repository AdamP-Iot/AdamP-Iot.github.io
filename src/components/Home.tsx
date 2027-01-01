import type { MouseEvent, ReactNode } from 'react';
import { owner, projects, results, schools, skills, work, type Entry, type Project } from '../content/portfolio';
import { statusLabel, useI18n, type UiKey } from '../i18n';

export const detailHref = (project: Project) => './projekty/' + project.id + '.html';
export type OpenProject = (project: Project, event: MouseEvent<HTMLAnchorElement>) => void;

export function Hero() {
  const { t } = useI18n();
  return <section className="hero" id="uvod">
    <div className="hero-picture" aria-hidden="true">
      <picture><source media="(max-aspect-ratio: 1/1)" srcSet="./media/uvod/vyska.webp"/><img src="./media/uvod/sirka.webp" alt="" width={2200} height={1232} fetchPriority="high"/></picture>
      {[0, 1, 2].map(n => <picture key={n} className={'leds leds-' + n}><source media="(max-aspect-ratio: 1/1)" srcSet={'./media/uvod/vyska-' + n + '.webp'}/><img src={'./media/uvod/sirka-' + n + '.webp'} alt="" width={2200} height={1232}/></picture>)}
    </div>
    <div className="hero-text">
      <h1>{owner.name}</h1>
      <p className="role">{t('role')}</p>
      <p>{t('motto')}</p>
      <p className="hero-links"><a className="button" href={owner.cv}>{t('cv')}</a><a href="#kontakt">{t('navContact')}</a></p>
    </div>
  </section>;
}

function Section({ id, title, children }: { id: string; title: UiKey; children: ReactNode }) {
  const { t } = useI18n();
  return <section className="section" id={id} aria-labelledby={id + '-title'} tabIndex={-1}>
    <h2 id={id + '-title'}>{t(title)}</h2>
    <div className="content">{children}</div>
  </section>;
}

function Entries({ items }: { items: Entry[] }) {
  const { t, p } = useI18n();
  return <ul className="entries">
    {items.map(item => <li key={item.title.cs}>
      <p className="when">{p(item.when)}</p>
      <div>
        <h4>{p(item.title)}</h4>
        <p className="place">{p(item.place)}</p>
        {item.text && <p>{p(item.text)}</p>}
        {item.link && <p><a href={item.link.url} target="_blank" rel="noopener">{p(item.link.label)}<span className="unseen"> ({t('newWindow')})</span></a></p>}
      </div>
    </li>)}
  </ul>;
}

export function About() {
  const { t, p } = useI18n();
  return <Section id="o-mne" title="aboutTitle">
    <div className="lead-row">
      <div>
        <div className="lead">{t('aboutLead').split('\n').map(line => <p key={line}>{line}</p>)}</div>
        <p><a className="button" href={owner.cv}>{t('cv')}</a></p>
      </div>
      <img src="./media/portret-2.webp" alt={t('portraitAlt')} width={800} height={960} loading="lazy"/>
    </div>

    <div className="part">
      <h3>{t('workTitle')}</h3>
      <Entries items={work}/>
      <h4 className="skills-title">{t('skillsTitle')}</h4>
      <dl className="skills">{skills.map(skill => <div key={skill.area.cs}><dt>{p(skill.area)}</dt><dd>{p(skill.list)}</dd></div>)}</dl>
    </div>

    <div className="part">
      <h3>{t('schoolTitle')}</h3>
      <Entries items={schools}/>
    </div>

    <div className="part">
      <h3>{t('lifeTitle')}</h3>
      <div className="life">
        <div><p>{t('life')}</p><p>{t('lifeSport')}</p><p>{t('lifeWeb')}</p><p>{t('lifeRest')}</p></div>
        <img src="./media/pes.webp" alt={t('dogAlt')} width={900} height={1600} loading="lazy"/>
        <img src="./media/stul.webp" alt={t('deskAlt')} width={900} height={1200} loading="lazy"/>
      </div>
    </div>
  </Section>;
}

export function Projects({ onOpen }: { onOpen: OpenProject }) {
  const { t, p } = useI18n();
  return <Section id="projekty" title="projectsTitle">
    {projects.map(project => <article className={project.image ? 'project pictured' : 'project'} key={project.id}>
      {project.image && <a className="project-image" href={detailHref(project)} tabIndex={-1} aria-hidden="true" onClick={event => onOpen(project, event)}>
        <img src={project.image.file} alt="" width={project.image.width} height={project.image.height} loading="lazy"/>
      </a>}
      <div className="project-text">
        <p className="when"><i className={'lamp lamp-' + project.status} aria-hidden="true"/>{p(statusLabel[project.status])}, {project.year}</p>
        <h3><a href={detailHref(project)} onClick={event => onOpen(project, event)}>{p(project.title ?? project.name)}</a></h3>
        <p className="place">{p(project.kind)}</p>
        <p>{p(project.text)}</p>
        {project.award && <p className="award">{p(project.award)}</p>}
        <p className="links">
          {project.visit && <a href={project.visit.url} target="_blank" rel="noopener">{p(project.visit.label)}<span className="unseen"> ({t('newWindow')})</span></a>}
          <a href={detailHref(project)} onClick={event => onOpen(project, event)}>{t('more')}<span className="unseen">: {p(project.name)}</span></a>
        </p>
      </div>
    </article>)}
  </Section>;
}

export function Results() {
  const { p } = useI18n();
  return <Section id="kurzy" title="resultsTitle">
    {results.map(group => <div className="part" key={group.title.cs}>
      <h3>{p(group.title)}</h3>
      <Entries items={group.entries}/>
    </div>)}
  </Section>;
}

export function Contact() {
  const { t } = useI18n();
  return <footer>
    <Section id="kontakt" title="contactTitle">
      <dl className="contact">
        <div><dt>{t('email')}</dt><dd><a href={'mailto:' + owner.email}>{owner.email}</a></dd></div>
        <div><dt>{t('phone')}</dt><dd><a href={'tel:' + owner.tel}>{owner.phone}</a></dd></div>
        <div><dt>GitHub</dt><dd><a href={owner.github} rel="me noopener">AdamP-Iot</a></dd></div>
        <div><dt>LinkedIn</dt><dd><a href={owner.linkedin} rel="me noopener">{owner.name}</a></dd></div>
      </dl>
    </Section>
    <img className="cable-end" src="./media/uvod/konec.webp" alt="" width={1800} height={756} loading="lazy"/>
  </footer>;
}

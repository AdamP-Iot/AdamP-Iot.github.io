import type { MouseEvent } from 'react';
import { projects, statuses, type Project } from '../content/portfolio';
import { statusLabel, useI18n } from '../i18n';

export function detailHref(project: Project) { return './projekty/' + project.id + '.html'; }

export type OpenProject = (project: Project, event: MouseEvent<HTMLAnchorElement>) => void;

function Entry({ project, onOpen }: { project: Project; onOpen: OpenProject }) {
  const { t, p } = useI18n();
  const { image } = project;
  const about = [p(project.label ?? project.category), project.year].filter(Boolean).join(', ');
  return <article className={'entry entry-' + project.id + (image ? '' : ' entry-plain')}>
    {image && <img src={image.file} alt={p(image.alt)} width={image.width} height={image.height} loading="lazy" decoding="async"/>}
    <div className="entry-text">
      <h4><a href={detailHref(project)} onClick={event => onOpen(project, event)}>{p(project.name)}</a></h4>
      <p className="entry-about">{about}</p>
      <p>{p(project.summary)}</p>
      {project.highlight && <p className="entry-award">{p(project.highlight)}</p>}
      <p className="entry-tech">{t('madeWith')} {project.technologies.map(tech => p(tech)).join(', ')}</p>
    </div>
  </article>;
}

export function Projects({ onOpen }: { onOpen: OpenProject }) {
  const { t, p } = useI18n();
  return <section className="projects" id="projekty" aria-labelledby="projects-title" tabIndex={-1}>
    <h2 id="projects-title">{t('projectsTitle')}</h2>
    {statuses.map(status => <section className="group" id={'status-' + status} key={status} aria-labelledby={'status-' + status + '-title'} tabIndex={-1}>
      <h3 id={'status-' + status + '-title'}><i className={'lamp lamp-' + status} aria-hidden="true"/>{p(statusLabel[status])}</h3>
      {projects.filter(project => project.status === status).map(project => <Entry key={project.id} project={project} onOpen={onOpen}/>)}
    </section>)}
  </section>;
}

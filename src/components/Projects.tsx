import type { MouseEvent, ReactNode } from 'react';
import { projects, statuses, type Project, type ProjectId } from '../content/portfolio';
import { statusLabel, useI18n } from '../i18n';
import { Atlas } from './Atlas';
import { SpontyMap } from './SpontyMap';
import { Telemetry } from './Telemetry';
import { Tower } from './Tower';

export function detailHref(project: Project) { return './projekty/' + project.id + '.html'; }

export type OpenProject = (project: Project, event: MouseEvent<HTMLAnchorElement>) => void;

function Photo({ project }: { project: Project }) {
  const { p } = useI18n();
  const image = project.image!;
  return <div className={'bay-stage ' + project.id + '-stage'}>
    <img src={image.file} alt={p(image.alt)} width={image.width} height={image.height} loading="lazy" decoding="async"/>
  </div>;
}

function Bay({ project, onOpen }: { project: Project; onOpen: OpenProject }) {
  const { t, p } = useI18n();
  const about = [p(project.label ?? project.category), project.year].filter(Boolean).join(', ');
  const stage: Record<ProjectId, ReactNode> = {
    beaconnet: <Photo project={project}/>,
    novamoda: <Photo project={project}/>,
    'muscle-atlas': <Atlas/>,
    sponty: <SpontyMap/>,
    opentelemetry: <Telemetry/>,
  };
  return <article className={'bay bay-' + project.id}>
    {stage[project.id]}
    <div className="bay-text">
      <h4><a href={detailHref(project)} onClick={event => onOpen(project, event)}>{p(project.name)}</a></h4>
      <p className="bay-about">{about}</p>
      <p className="bay-summary">{p(project.summary)}</p>
      {project.highlight && <p className="bay-award">{p(project.highlight)}</p>}
      <p className="bay-tech">{t('madeWith')} {project.technologies.map(tech => p(tech)).join(', ')}</p>
    </div>
  </article>;
}

export function Projects({ onOpen }: { onOpen: OpenProject }) {
  const { t, p } = useI18n();
  return <section className="projects" id="projekty" aria-labelledby="projects-title" tabIndex={-1}>
    <div className="projects-list">
      <h2 id="projects-title">{t('projectsTitle')}</h2>
      {statuses.map(status => <section className={'group group-' + status} id={'status-' + status} key={status} aria-labelledby={'status-' + status + '-title'} tabIndex={-1}>
        <h3 id={'status-' + status + '-title'}><i className={'lamp lamp-' + status} aria-hidden="true"/>{p(statusLabel[status])}</h3>
        {projects.filter(project => project.status === status).map(project => <Bay key={project.id} project={project} onOpen={onOpen}/>)}
      </section>)}
    </div>
    <Tower/>
  </section>;
}

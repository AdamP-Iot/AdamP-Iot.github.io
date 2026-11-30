import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { projects, statuses, type Project } from '../content/portfolio';
import { statusLabel, useI18n } from '../i18n';
import { Icon } from './Icon';
import { Led, SignalTower } from './SignalTower';

export function detailHref(project: Project) { return './projekty/' + project.id + '.html'; }

export type OpenProject = (project: Project, event: MouseEvent<HTMLAnchorElement>) => void;

function Feature({ project, onOpen }: { project: Project; onOpen: OpenProject }) {
  const { t, p } = useI18n();
  return <article className="feature" data-reveal>
    <a className="feature-link" href={detailHref(project)} onClick={event => onOpen(project, event)}>
      <div className="feature-media">
        {project.image && <img src={project.image.file} alt={p(project.image.alt)} width={project.image.width} height={project.image.height} loading="lazy" decoding="async"/>}
        <span className="feature-glow" aria-hidden="true"/>
      </div>
      <div className="feature-body">
        <p className="feature-meta"><Led status={project.status}/>{project.label && p(project.label)}{project.year && <span>{project.year}</span>}</p>
        <h4 className="feature-title">{p(project.name)}</h4>
        <p className="feature-lead">{p(project.summary)}</p>
        {project.highlight && <p className="feature-award"><Icon name="award" size={18}/>{p(project.highlight)}</p>}
        <ul className="tags">{project.technologies.map(tech => <li key={tech.cs}>{p(tech)}</li>)}</ul>
        <span className="feature-cta">{t('readCaseFull')}<Icon name="arrow" size={18}/></span>
      </div>
      <SignalTower lit={['done']} className="feature-tower"/>
    </a>
  </article>;
}

function Row({ project, onOpen, onPreview }: {
  project: Project;
  onOpen: OpenProject;
  onPreview: (project: Project | undefined, event?: PointerEvent<HTMLAnchorElement>) => void;
}) {
  const { t, p } = useI18n();
  return <article className="row" data-reveal>
    <a className="row-link" href={detailHref(project)} onClick={event => onOpen(project, event)}
      onPointerEnter={event => onPreview(project, event)} onPointerMove={event => onPreview(project, event)} onPointerLeave={() => onPreview(undefined)}>
      <span className={'row-meta' + (project.year ? '' : ' row-meta-bare')}><Led status={project.status}/>{project.year}</span>
      <span className="row-title">
        <h4>{p(project.name)}</h4>
        <small>{p(project.category)}{project.label && ' · ' + p(project.label)}</small>
      </span>
      <span className="row-summary">{p(project.summary)}</span>
      <span className="row-tech">{project.technologies.map(tech => p(tech)).join(' · ')}</span>
      <span className="row-cta"><span>{t('readCase')}</span><Icon name="arrow" size={18}/></span>
      {project.image && <img className="row-thumb" src={project.image.file} alt="" width={project.image.width} height={project.image.height} loading="lazy" decoding="async"/>}
    </a>
  </article>;
}

export function Projects({ onOpen }: { onOpen: OpenProject }) {
  const { t, p } = useI18n();
  const preview = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<Project>();
  const fine = useRef(false);

  useEffect(() => {
    const query = matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => { fine.current = query.matches; };
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  function onPreview(project: Project | undefined, event?: PointerEvent<HTMLAnchorElement>) {
    if (!fine.current || !project?.image) { setShown(undefined); return; }
    setShown(project);
    const box = preview.current;
    if (!event || !box) return;
    const width = box.offsetWidth || 304, height = box.offsetHeight || 190;
    const x = Math.min(event.clientX + 28, innerWidth - width - 16);
    const y = event.clientY - height - 32 < 80 ? event.clientY + 32 : event.clientY - height - 32;
    box.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
  }

  return <section className="projects" id="projekty" aria-labelledby="projects-title" tabIndex={-1}>
    <div className="shell">
      <header className="section-head" data-reveal>
        <h2 id="projects-title">{t('projectsTitle')}</h2>
        
      </header>
      <div className="board">
        {statuses.map(status => {
          const items = projects.filter(project => project.status === status);
          return <div className={'group group-' + status} id={'status-' + status} key={status} aria-labelledby={'status-' + status + '-title'}>
            <div className="group-rail" aria-hidden="true"><Led status={status} size="lg"/></div>
            <div className="group-main">
              <h3 className="group-title" id={'status-' + status + '-title'}>{p(statusLabel[status])}</h3>
              <div className="group-items">
                {items.map(project => project.id === 'beaconnet'
                  ? <Feature key={project.id} project={project} onOpen={onOpen}/>
                  : <Row key={project.id} project={project} onOpen={onOpen} onPreview={onPreview}/>)}
              </div>
            </div>
          </div>;
        })}
      </div>
    </div>
    <div className="preview" ref={preview} data-visible={shown ? '' : undefined} aria-hidden="true">
      {shown?.image && <img src={shown.image.file} alt="" width={shown.image.width} height={shown.image.height}/>}
    </div>
  </section>;
}

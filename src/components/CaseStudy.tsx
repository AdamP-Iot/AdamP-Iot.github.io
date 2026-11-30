import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { projects, type CaseStudy, type Project } from '../content/portfolio';
import { statusLabel, useI18n } from '../i18n';
import { Icon } from './Icon';
import { detailHref } from './Projects';
import { Led, SignalTower } from './SignalTower';

export function nextProject(project: Project) {
  const index = projects.findIndex(item => item.id === project.id);
  return projects[(index + 1) % projects.length];
}

export function isCaseStudy(value: unknown, id: string): value is CaseStudy {
  const data = value as CaseStudy | null;
  return !!data && data.id === id && Array.isArray(data.sections) && Array.isArray(data.links) && typeof data.lead?.cs === 'string';
}

export function CaseStudyView({ project, study, standalone = false, onNext }: {
  project: Project;
  study: CaseStudy;
  standalone?: boolean;
  onNext?: (project: Project, event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { t, p, lang } = useI18n();
  const Heading = standalone ? 'h1' : 'h2';
  const next = nextProject(project);
  const wide = project.image && project.image.width > project.image.height * 1.6;

  return <article className={'case case-' + project.status + (project.id === 'beaconnet' ? ' case-beacon' : '')}>
    <header className="case-head">
      <p className="case-kicker"><Led status={project.status}/>{p(statusLabel[project.status])}<span>{t('caseStudy')}</span></p>
      <Heading className="case-title" id="case-title">{p(project.name)}</Heading>
      <p className="case-lead">{p(study.lead)}</p>
    </header>

    <dl className="case-facts">
      {project.year && <div><dt>{t('factYear')}</dt><dd>{project.year}</dd></div>}
      {study.facts?.map(fact => <div key={fact.label.cs}><dt>{p(fact.label)}</dt><dd>{p(fact.value)}</dd></div>)}
      <div><dt>{t('factTech')}</dt><dd>{project.technologies.map(tech => p(tech)).join(', ')}</dd></div>
    </dl>

    {project.image && <figure className={'case-figure' + (wide ? ' case-figure-wide' : '')}>
      <img src={project.image.file} alt={p(project.image.alt)} width={project.image.width} height={project.image.height}/>
      {project.id === 'beaconnet' && <><span className="feature-glow" aria-hidden="true"/><SignalTower intro lit={['done']} className="case-tower"/></>}
    </figure>}

    <div className="case-sections">
      {study.sections.map(section => <section className="case-section" key={section.title.cs}>
        <h3>{p(section.title)}</h3>
        <div>{section.body[lang].map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      </section>)}
    </div>

    {study.note && <aside className="case-note">
      <Led status="done" size="lg"/>
      <div><strong>{p(study.note.label)}</strong><p>{p(study.note.text)}</p></div>
    </aside>}

    {study.links.length > 0 && <div className="case-links">
      {study.links.map(link => <a key={link.url} className="button" href={link.url} target="_blank" rel="noopener" aria-label={p(link.label) + ' (' + t('newWindow') + ')'}>
        <Icon name={link.icon} size={18}/>{p(link.label)}<Icon name="external" size={15} className="external"/>
      </a>)}
    </div>}

    <a className="case-next" href={detailHref(next)} onClick={event => onNext?.(next, event)}>
      <span>{t('nextProject')}</span>
      <strong><Led status={next.status}/>{p(next.name)}</strong>
      <Icon name="arrow" size={22}/>
    </a>
  </article>;
}

const cache = new Map<string, CaseStudy>();

export function CaseStudyDialog({ project, onDismiss, onNext }: {
  project: Project;
  onDismiss: () => void;
  onNext: (project: Project, event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { t, p } = useI18n();
  const dialog = useRef<HTMLDialogElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [study, setStudy] = useState<CaseStudy | undefined>(() => cache.get(project.id));
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    closeButton.current?.focus({ preventScroll: true });
    document.documentElement.classList.add('dialog-open');
    return () => { document.documentElement.classList.remove('dialog-open'); if (element.open) element.close(); };
  }, []);

  useEffect(() => {
    if (cache.has(project.id)) return;
    const controller = new AbortController();
    const mirror = './data/' + project.id + '.json';
    const urls = __STATIC_PAGES__ ? [mirror] : ['./api/projects?id=' + project.id, mirror];
    async function load() {
      for (const url of urls) {
        try {
          const response = await fetch(url, { signal: controller.signal });
          if (!response.ok) continue;
          const data: unknown = await response.json();
          if (!isCaseStudy(data, project.id) || controller.signal.aborted) continue;
          cache.set(project.id, data);
          setStudy(data);
          return;
        } catch {
          if (controller.signal.aborted) return;
        }
      }
      if (!controller.signal.aborted) setFailed(true);
    }
    void load();
    return () => controller.abort();
  }, [project.id, attempt]);

  function onScroll() {
    const element = dialog.current;
    if (!element || !progress.current) return;
    const max = element.scrollHeight - element.clientHeight;
    progress.current.style.transform = 'scaleX(' + (max > 0 ? element.scrollTop / max : 0) + ')';
  }

  return <dialog className="case-dialog" ref={dialog} aria-label={p(project.name)} onScroll={onScroll} onCancel={event => { event.preventDefault(); onDismiss(); }}>
    <div className="case-bar">
      <div className="case-progress" ref={progress} aria-hidden="true"/>
      <p className="case-bar-title"><Led status={project.status}/>{p(project.name)}</p>
      <button type="button" className="icon-button" aria-label={t('close')} title={t('close')} onClick={onDismiss} ref={closeButton}><Icon name="close" size={18}/></button>
    </div>
    <div className="case-shell">
      {study ? <CaseStudyView project={project} study={study} onNext={onNext}/>
        : failed ? <div className="case-status" role="status">
          <p>{t('loadError')}</p>
          <button type="button" className="button" onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>{t('retry')}</button>
          <a className="text-link" href={detailHref(project)}>{t('openPage')}</a>
        </div>
        : <p className="case-status" role="status">{t('loading')}</p>}
    </div>
  </dialog>;
}

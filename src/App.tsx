import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { projectById, type CaseStudy, type Project } from './content/portfolio';
import { LangProvider, useI18n } from './i18n';
import { CaseStudyDialog, CaseStudyView } from './components/CaseStudy';
import { Header } from './components/Header';
import { About, Contact, Hero, Projects, Results } from './components/Home';
import { Switches } from './components/Switches';

const titleLink = (id: string) => document.querySelector<HTMLElement>('.project h3 a[href="./projekty/' + id + '.html"]');
const selectedFromUrl = () => projectById(new URL(location.href).searchParams.get('projekt') ?? '');

function Home() {
  const { t } = useI18n();
  const [selected, setSelected] = useState<Project>();
  const opener = useRef<HTMLElement | null>(null);

  const restoreFocus = () => {
    const target = opener.current ?? document.getElementById('projekty');
    opener.current = null;
    requestAnimationFrame(() => target?.focus({ preventScroll: true }));
  };

  useEffect(() => {
    const sync = () => {
      const current = selectedFromUrl();
      setSelected(current);
      if (current && !opener.current) opener.current = titleLink(current.id);
      if (!current && opener.current) restoreFocus();
    };
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  const close = useCallback(() => {
    if (history.state?.apDetail) {
      history.back();
    } else {
      const url = new URL(location.href);
      url.searchParams.delete('projekt');
      history.replaceState(history.state, '', url);
      setSelected(undefined);
      restoreFocus();
    }
  }, []);

  function usable(event: MouseEvent<HTMLAnchorElement>) {
    return !(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0 || !window.HTMLDialogElement);
  }

  function open(project: Project, event: MouseEvent<HTMLAnchorElement>) {
    if (!usable(event)) return;
    event.preventDefault();
    opener.current = titleLink(project.id);
    const url = new URL(location.href);
    url.searchParams.set('projekt', project.id);
    history.pushState({ apDetail: true }, '', url);
    setSelected(project);
  }

  function openNext(project: Project, event: MouseEvent<HTMLAnchorElement>) {
    if (!usable(event)) return;
    event.preventDefault();
    const url = new URL(location.href);
    url.searchParams.set('projekt', project.id);
    history.replaceState(history.state, '', url);
    opener.current = titleLink(project.id);
    setSelected(project);
  }

  return <>
    <a className="skip-link" href="#o-mne">{t('skip')}</a>
    <Header/>
    <main><Hero/><About/><Projects onOpen={open}/><Results/></main>
    <Contact/>
    {selected && <CaseStudyDialog key={selected.id} project={selected} onDismiss={close} onNext={openNext}/>}
  </>;
}

function Standalone({ project, study }: { project: Project; study: CaseStudy }) {
  const { t } = useI18n();
  return <>
    <header className="case-head">
      <a href="./#projekty">{t('backToProjects')}</a>
      <Switches/>
    </header>
    <main><CaseStudyView project={project} study={study} standalone/></main>
  </>;
}

export default function App() {
  return <LangProvider><Home/></LangProvider>;
}

export function StandalonePage({ project, study }: { project: Project; study: CaseStudy }) {
  return <LangProvider><Standalone project={project} study={study}/></LangProvider>;
}

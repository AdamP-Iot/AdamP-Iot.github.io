import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { projectById, type CaseStudy, type Project } from './content/portfolio';
import { LangProvider, useI18n } from './i18n';
import { Header, Brand } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Hobby } from './components/Hobby';
import { Tower, useLamp } from './components/Tower';
import { Projects } from './components/Projects';
import { Contact, Footer } from './components/Contact';
import { CaseStudyDialog, CaseStudyView } from './components/CaseStudy';
import { Icon } from './components/Icon';
import { LangSwitch } from './components/LangSwitch';
import { ThemeSwitch } from './components/ThemeSwitch';

const selectedFromUrl = () => projectById(new URL(location.href).searchParams.get('projekt') ?? '');

function Home() {
  const { t } = useI18n();
  const [selected, setSelected] = useState<Project>();
  const opener = useRef<HTMLElement | null>(null);
  useLamp();

  const restoreFocus = () => {
    const target = opener.current ?? document.getElementById('projekty');
    opener.current = null;
    requestAnimationFrame(() => target?.focus({ preventScroll: true }));
  };

  useEffect(() => {
    const sync = () => {
      const current = selectedFromUrl();
      setSelected(current);
      if (current && !opener.current) opener.current = document.querySelector('a[href="./projekty/' + current.id + '.html"]');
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
    opener.current = event.currentTarget;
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
    opener.current = document.querySelector('a[href="./projekty/' + project.id + '.html"]');
    setSelected(project);
  }

  return <>
    <a className="skip-link" href="#projekty">{t('skip')}</a>
    <Header/>
    <div className="page">
      <div>
        <main><Hero/><About/><Hobby/><Projects onOpen={open}/><Contact/></main>
        <Footer/>
      </div>
      <Tower/>
    </div>
    {selected && <CaseStudyDialog key={selected.id} project={selected} onDismiss={close} onNext={openNext}/>}
  </>;
}

function Standalone({ project, study }: { project: Project; study: CaseStudy }) {
  const { t } = useI18n();
  return <>
    <header className="masthead">
      <div className="header-inner">
        <Brand href="./#uvod"/>
        <div className="header-actions">
          <a className="text-link back-link" href="./#projekty"><Icon name="arrowLeft" size={17}/>{t('backToProjects')}</a>
          <LangSwitch/>
          <ThemeSwitch/>
        </div>
      </div>
    </header>
    <main className="standalone"><CaseStudyView project={project} study={study} standalone/></main>
    <Footer home="./#uvod"/>
  </>;
}

export default function App() {
  return <LangProvider><Home/></LangProvider>;
}

export function StandalonePage({ project, study }: { project: Project; study: CaseStudy }) {
  return <LangProvider><Standalone project={project} study={study}/></LangProvider>;
}

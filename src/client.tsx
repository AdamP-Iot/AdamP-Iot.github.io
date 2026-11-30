import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { StandalonePage } from './App';
import { isCaseStudy } from './components/CaseStudy';
import { projectById } from './content/portfolio';
import './styles/main.css';

const root = document.getElementById('root');
const page = root?.dataset.project;

if (root && page) {
  const project = projectById(page);
  const data: unknown = JSON.parse(document.getElementById('case-data')?.textContent ?? 'null');
  if (project && isCaseStudy(data, project.id)) hydrateRoot(root, <StandalonePage project={project} study={data}/>);
} else if (root) {
  if (root.childElementCount > 0) hydrateRoot(root, <App/>);
  else createRoot(root).render(<App/>);
}

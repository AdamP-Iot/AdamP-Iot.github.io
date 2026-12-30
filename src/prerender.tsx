import { renderToString } from 'react-dom/server';
import App, { StandalonePage } from './App';
import { owner, projects, type Project } from './content/portfolio';
import { details } from '../server/details';
import { makeVCard } from '../server/api';

export { owner, projects, details, makeVCard };

export const renderHome = () => renderToString(<App/>);

const escapeAttr = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const safeJson = (value: unknown) => JSON.stringify(value).replaceAll('<', '\\u003c');

export function renderProjectDocument(template: string, project: Project, meta = '') {
  const study = details[project.id];
  const name = escapeAttr(project.name.cs + ', Adam Picka');
  const description = escapeAttr(study.lead.cs);
  const body = renderToString(<StandalonePage project={project} study={study}/>);
  return template
    .replace('<head>', '<head><base href="../">')
    .replace(/<title>.*?<\/title>/, '<title>' + name + '</title>')
    .replace(/(<meta name="description" content=")[^"]*(")/, '$1' + description + '$2')
    .replace(/(<meta property="og:title" content=")[^"]*(")/, '$1' + name + '$2')
    .replace(/(<meta property="og:description" content=")[^"]*(")/, '$1' + description + '$2')
    .replace('</head>', meta + '</head>')
    .replace('<div id="root">', '<div id="root" data-project="' + project.id + '">')
    .replace('<!--app-html-->', () => body)
    .replace('</body>', () => '<script type="application/json" id="case-data">' + safeJson(study) + '</script></body>');
}

import type { Status } from '../content/portfolio';

const order: Status[] = ['planned', 'active', 'done'];

export function Led({ status, size = 'sm' }: { status: Status; size?: 'sm' | 'lg' }) {
  return <span className={'led led-' + status + (size === 'lg' ? ' led-lg' : '')} aria-hidden="true"/>;
}

export function SignalTower({ lit = order, focus, intro = false, className = '' }: {
  lit?: Status[];
  focus?: Status;
  intro?: boolean;
  className?: string;
}) {
  return <div className={'tower' + (intro ? ' tower-intro' : '') + (className ? ' ' + className : '')} data-focus={focus} aria-hidden="true">
    <span className="tower-cap"/>
    {order.map(status => <span key={status} className={'tower-lamp lamp-' + status} data-on={lit.includes(status) || undefined}/>)}
    <span className="tower-neck"/>
    <span className="tower-pole"/>
  </div>;
}

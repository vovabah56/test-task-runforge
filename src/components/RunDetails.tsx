import {useEffect} from 'react';
import {X, GitBranch, Clock3, CalendarDays, Copy, Terminal, CheckCircle2} from 'lucide-react';
import type {Run} from '../types/run';
import {StatusBadge} from './StatusBadge';
import {formatDate, formatDuration} from '../utils/format';

type Props = { run: Run; onClose: () => void };

export function RunDetails({run, onClose}: Props) {

    useEffect(() => {

        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };

        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose]);

    return <div className="modal-backdrop" onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
    }}>
        <section className="details-modal" role="dialog" aria-modal="true" aria-labelledby="details-title">
            <header className="modal-header">
                <div>
                    <div className="eyebrow">RUN DETAILS <span>/{run.id}</span></div>
                    <h2 id="details-title">{run.name}</h2></div>
                <button className="icon-button" onClick={onClose} aria-label="Close details"><X size={20}/></button>
            </header>
            <div className="details-content">
                <div className="details-status-row"><StatusBadge status={run.status}/>
                    <span className="detail-repo">{run.repository}</span>
                </div>
                <div className="detail-metrics">
                    <div><span><GitBranch size={14}/> BRANCH</span><b>{run.branch}</b></div>
                    <div><span><CalendarDays size={14}/> CREATED</span><b>{formatDate(run.createdAt)}</b></div>
                    <div><span><Clock3 size={14}/> DURATION</span><b>{formatDuration(run.durationSeconds)}</b></div>
                </div>
                <section className="detail-section">
                    <div className="section-heading">
                        <h3><Terminal size={16}/> Execution logs</h3>
                        <span>{run.logs.length} entries</span></div>
                    <div className="logs-panel">{run.logs.length ? run.logs.map((line, index) => <div
                            className="log-line" key={`${run.id}-${index}`}>
                            <span>{String(index + 1).padStart(2, '0')}</span><code>{line}</code></div>) :
                        <p>No logs available.</p>}</div>
                </section>
                {run.result && <section className="detail-section">
                    <div className="section-heading"><h3><CheckCircle2 size={16}/> Result</h3></div>
                    <div className="result-panel">{run.result}</div>
                </section>}</div>
            <footer className="modal-footer"><span><span className="live-dot"/> Isolated runtime</span>
                <button className="secondary-button" onClick={() => void navigator.clipboard?.writeText(run.id)}><Copy
                    size={14}/> Copy run ID
                </button>
                <button className="primary-button" onClick={onClose}>Done</button>
            </footer>
        </section>
    </div>;
}

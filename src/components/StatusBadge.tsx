import type {RunStatus} from '../types/run';

const labels: Record<RunStatus, string> = {
    queued: 'Queued',
    running: 'Running',
    succeeded: 'Succeeded',
    failed: 'Failed'
};

export function StatusBadge({status}: { status: RunStatus }) {
    return <span className={`status-badge status-${status}`}><span className="status-dot"
                                                                   aria-hidden="true"/>{labels[status]}</span>;
}

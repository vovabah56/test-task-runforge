import {ArrowUpRight, GitBranch, Clock3} from 'lucide-react';
import type {Run} from '../types/run';
import {StatusBadge} from './StatusBadge';
import {formatDate, formatDuration} from '../utils/format';

type Props = { runs: Run[]; onSelect: (run: Run) => void };

export function RunTable({runs, onSelect}: Props) {
    return <>
        <div className="run-table-wrap">
            <table className="run-table">
                <thead>
                <tr>
                    <th>RUN</th>
                    <th>REPOSITORY</th>
                    <th>STATUS</th>
                    <th>CREATED</th>
                    <th>DURATION</th>
                    <th/>
                </tr>
                </thead>
                <tbody>{runs.map((run) => <tr key={run.id} onClick={() => onSelect(run)} tabIndex={0}
                                              onKeyDown={(event) => {
                                                  if (event.key === 'Enter' || event.key === ' ') {
                                                      event.preventDefault();
                                                      onSelect(run);
                                                  }
                                              }}>
                    <td>
                        <div className="run-name">{run.name}</div>
                        <div className="run-id">#{run.id}</div>
                    </td>
                    <td><span className="repo-name">{run.repository}</span><span className="branch-name"><GitBranch
                        size={12}/>{run.branch}</span></td>
                    <td><StatusBadge status={run.status}/></td>
                    <td className="date-cell">{formatDate(run.createdAt)}</td>
                    <td className="duration-cell"><Clock3 size={14}/>{formatDuration(run.durationSeconds)}</td>
                    <td>
                        <button className="open-run" aria-label={`Open ${run.name}`} tabIndex={-1}><ArrowUpRight
                            size={17}/></button>
                    </td>
                </tr>)}</tbody>
            </table>
        </div>
        <div className="mobile-run-list">{runs.map((run) => <button className="mobile-run-card" key={run.id}
                                                                    onClick={() => onSelect(run)}>
            <div className="mobile-card-top"><span className="run-name">{run.name}</span><StatusBadge
                status={run.status}/></div>
            <span className="repo-name">{run.repository}</span><span className="branch-name"><GitBranch
            size={12}/>{run.branch}</span>
            <div className="mobile-card-meta"><span>{formatDate(run.createdAt)}</span><span><Clock3
                size={13}/>{formatDuration(run.durationSeconds)}</span></div>
        </button>)}</div>
    </>;
}

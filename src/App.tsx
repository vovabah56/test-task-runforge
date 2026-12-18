import {useEffect, useMemo, useState} from 'react';
import { SlidersHorizontal } from 'lucide-react';
import {Sidebar} from './components/Sidebar';
import {RunFilters} from './components/RunFilters';
import {RunTable} from './components/RunTable';
import {RunDetails} from './components/RunDetails';
import {EmptyState, ErrorState, LoadingState} from './components/RunStates';
import {useRuns} from './hooks/useRuns';
import type {Run, StatusFilter} from './types/run';
import './styles.css';

type SortOption = 'date-desc' | 'date-asc' | 'duration-desc' | 'duration-asc';
const validStatuses: StatusFilter[] = ['all', 'queued', 'running', 'succeeded', 'failed'];

function readStatusFromUrl(): StatusFilter {
    const value = new URLSearchParams(window.location.search).get('status');
    return validStatuses.includes(value as StatusFilter) ? (value as StatusFilter) : 'all';
}

export default function App() {
    const {runs, loading, error, retry} = useRuns();
    const [filter, setFilter] = useState<StatusFilter>(readStatusFromUrl);
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState<SortOption>('date-desc');
    const [selectedRun, setSelectedRun] = useState<Run | null>(null);

    useEffect(() => {
        const syncStatusWithUrl = () => setFilter(readStatusFromUrl());
        window.addEventListener('popstate', syncStatusWithUrl);
        return () => window.removeEventListener('popstate', syncStatusWithUrl);
    }, []);

    const changeFilter = (nextFilter: StatusFilter) => {
        setFilter(nextFilter);
        const params = new URLSearchParams(window.location.search);
        if (nextFilter === 'all') params.delete('status');
        else params.set('status', nextFilter);
        const query = params.toString();
        window.history.pushState({}, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`);
    };

    const visibleRuns = useMemo(() => {
        const query = search.trim().toLowerCase();
        const filtered = runs.filter((run) => {
            const matchesStatus = filter === 'all' || run.status === filter;
            const matchesSearch = !query || run.name.toLowerCase().includes(query) || run.repository.toLowerCase().includes(query);
            return matchesStatus && matchesSearch;
        });
        return filtered.sort((a, b) => {
            if (sort === 'date-desc') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            if (sort === 'date-asc') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
            const aDuration = a.durationSeconds;
            const bDuration = b.durationSeconds;
            if (aDuration === undefined) return 1;
            if (bDuration === undefined) return -1;
            return sort === 'duration-desc' ? bDuration - aDuration : aDuration - bDuration;
        });
    }, [runs, filter, search, sort]);

    const resetFilters = () => {
        setSearch('');
        changeFilter('all');
    };
    const counts = {
        total: runs.length,
        running: runs.filter((run) => run.status === 'running').length,
        succeeded: runs.filter((run) => run.status === 'succeeded').length,
        failed: runs.filter((run) => run.status === 'failed').length
    };

    return <div className="app-shell" id="top"><Sidebar/>
        <main className="main-content" id="runs">
            <header className="topbar">
                <div className="breadcrumb"><span>Workspace</span><span>/</span><b>Runs</b></div>
            </header>
            <div className="page-content">
                <div className="page-heading">
                    <div>
                        <h1>Runs<span className="heading-period">.</span></h1><p className="page-description">Monitor,
                        inspect, and manage your AI agent executions.</p></div>
                </div>
                <div className="stats-grid">
                    <div className="stat-card"><span className="stat-label">TOTAL RUNS </span><b>{loading ? '—' : counts.total.toString().padStart(2, '0')}</b><small>Across
                        all repositories</small></div>
                    <div className="stat-card"><span className="stat-label">IN PROGRESS <span
                        className="stat-dot running-dot"/></span><b>{loading ? '—' : counts.running.toString().padStart(2, '0')}</b><small>Currently
                        executing</small></div>
                    <div className="stat-card"><span className="stat-label">SUCCEEDED <span
                        className="stat-dot success-dot"/></span><b>{loading ? '—' : counts.succeeded.toString().padStart(2, '0')}</b><small>Completed
                        successfully</small></div>
                    <div className="stat-card"><span className="stat-label">FAILED <span
                        className="stat-dot failed-dot"/></span><b>{loading ? '—' : counts.failed.toString().padStart(2, '0')}</b><small>Need
                        your attention</small></div>
                </div>
                <section className="runs-section">
                    <div className="section-top">
                        <div>
                            <div className="section-title-row"><h2>Recent runs</h2><span
                                className="count-pill">{loading ? '…' : visibleRuns.length}</span></div>
                            <p>Track the latest activity across your agents.</p></div>
                        <button className="view-options" onClick={resetFilters}><SlidersHorizontal size={15}/> Reset
                            filters
                        </button>
                    </div>
                    <RunFilters filter={filter} onFilterChange={changeFilter} search={search} onSearchChange={setSearch}
                                total={visibleRuns.length} sort={sort} onSortChange={setSort}/>{loading ?
                    <LoadingState/> : error ?
                        <ErrorState message={error} onRetry={() => void retry()}/> : visibleRuns.length ?
                            <RunTable runs={visibleRuns} onSelect={setSelectedRun}/> :
                            <EmptyState onReset={resetFilters}/>}
                </section>
                <footer className="page-footer"><span>RUNFORGE <b>·</b> DEVELOPER WORKSPACE</span>
                </footer>
            </div>
        </main>
        {selectedRun && <RunDetails run={selectedRun} onClose={() => setSelectedRun(null)}/>}</div>;
}

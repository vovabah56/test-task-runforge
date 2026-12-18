import {Search, X, ArrowUpDown} from 'lucide-react';
import type {StatusFilter} from '../types/run';

export type SortOption = 'date-desc' | 'date-asc' | 'duration-desc' | 'duration-asc';
const filters: { value: StatusFilter; label: string }[] = [{value: 'all', label: 'All runs'}, {
    value: 'queued',
    label: 'Queued'
}, {value: 'running', label: 'Running'}, {value: 'succeeded', label: 'Succeeded'}, {value: 'failed', label: 'Failed'}];
type Props = {
    filter: StatusFilter;
    onFilterChange: (value: StatusFilter) => void;
    search: string;
    onSearchChange: (value: string) => void;
    total: number;
    sort: SortOption;
    onSortChange: (value: SortOption) => void
};

export function RunFilters({filter, onFilterChange, search, onSearchChange, total, sort, onSortChange}: Props) {
    return <div className="toolbar">
        <div className="filter-tabs" role="group" aria-label="Filter runs by status">{filters.map((item) => <button
            key={item.value} className={`filter-tab ${filter === item.value ? 'selected' : ''}`}
            onClick={() => onFilterChange(item.value)}
            aria-pressed={filter === item.value}>{item.label}</button>)}</div>
        <label className="search-box"><Search size={17}/><input aria-label="Search runs"
                                                                placeholder="Search runs or repositories..."
                                                                value={search}
                                                                onChange={(event) => onSearchChange(event.target.value)}/>{search &&
            <button className="clear-search" aria-label="Clear search" onClick={() => onSearchChange('')}><X size={15}/>
            </button>}</label><label className="sort-control"><ArrowUpDown size={14}/><span
        className="sr-only">Sort runs</span><select aria-label="Sort runs" value={sort}
                                                    onChange={(event) => onSortChange(event.target.value as SortOption)}>
        <option value="date-desc">Newest first</option>
        <option value="date-asc">Oldest first</option>
        <option value="duration-desc">Longest first</option>
        <option value="duration-asc">Shortest first</option>
    </select></label><span className="results-count">{total} runs</span></div>;
}

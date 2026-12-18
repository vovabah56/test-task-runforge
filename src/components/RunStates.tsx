import {AlertCircle, Inbox, LoaderCircle, RefreshCw} from 'lucide-react';

export function LoadingState() {
    return <div className="loading-state" aria-label="Loading runs">
        <div className="skeleton-heading"/>
        <div className="skeleton-row"/>
        <div className="skeleton-row"/>
        <div className="skeleton-row"/>
        <div className="loading-label"><LoaderCircle className="spin" size={17}/> Fetching latest runs...</div>
    </div>;
}

export function ErrorState({message, onRetry}: { message: string; onRetry: () => void }) {
    return <div className="empty-state"><span className="empty-icon error-icon"><AlertCircle size={25}/></span>
        <h3>Something went wrong</h3><p>{message}. Check your connection and try again.</p>
        <button className="primary-button" onClick={onRetry}><RefreshCw size={15}/> Try again</button>
    </div>;
}

export function EmptyState({onReset}: { onReset: () => void }) {
    return <div className="empty-state"><span className="empty-icon"><Inbox size={25}/></span><h3>No runs found</h3>
        <p>We couldn't find any runs matching your search. Try another query or clear your filters.</p>
        <button className="secondary-button" onClick={onReset}>Clear search & filters</button>
    </div>;
}

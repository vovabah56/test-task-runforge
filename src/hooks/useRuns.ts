import {useCallback, useEffect, useState} from 'react';
import {fetchRuns} from '../services/runsApi';
import type {Run} from '../types/run';

export function useRuns() {
    const [runs, setRuns] = useState<Run[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const loadRuns = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            setRuns(await fetchRuns());
        } catch (cause) {
            setError(cause instanceof Error ? cause.message : 'Произошла неизвестная ошибка');
        } finally {
            setLoading(false);
        }
    }, []);
    useEffect(() => {
        void loadRuns();
    }, [loadRuns]);
    return {runs, loading, error, retry: loadRuns};
}


import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

vi.mock('./services/runsApi', () => ({
    fetchRuns: async () => (await import('./mocks/runs')).mockRuns
}));

afterEach(() => {
    cleanup();
    vi.clearAllMocks();
    window.history.replaceState({}, '', '/');
});

async function loadedApp() {
    render(<App />);
    await screen.findAllByText('Auth refactor');
}

describe('Runs dashboard', () => {
    it('filters runs by status', async () => {
        await loadedApp();

        fireEvent.click(screen.getByRole('button', { name: 'Failed' }));

        expect(
            screen.getAllByText('Optimize image pipeline').length
        ).toBeGreaterThan(0);

        expect(
            screen.queryAllByText('Auth refactor', {
                selector: '.run-name'
            })
        ).toHaveLength(0);
    });

    it('searches by run name or repository', async () => {
        await loadedApp();

        fireEvent.change(
            screen.getByRole('textbox', { name: 'Search runs' }),
            { target: { value: 'payments' } }
        );

        expect(
            screen.getAllByText('Fix checkout tests').length
        ).toBeGreaterThan(0);

        expect(
            screen.queryAllByText('Auth refactor')
        ).toHaveLength(0);
    });

    it('persists the selected status in the URL', async () => {
        await loadedApp();

        fireEvent.click(screen.getByRole('button', { name: 'Running' }));

        expect(
            new URLSearchParams(window.location.search).get('status')
        ).toBe('running');

        expect(
            screen.getAllByText('Auth refactor').length
        ).toBeGreaterThan(0);

        expect(
            screen.queryAllByText('Fix checkout tests')
        ).toHaveLength(0);
    });

    it('sorts runs by duration', async () => {
        await loadedApp();

        fireEvent.change(
            screen.getByRole('combobox', { name: 'Sort runs' }),
            { target: { value: 'duration-desc' } }
        );

        const rows = screen.getAllByRole('row');

        expect(
            within(rows[1]).getByText('Add user profile endpoint')
        ).toBeInTheDocument();
    });

    it('opens run details when a row is selected', async () => {
        await loadedApp();

        const runName = screen
            .getAllByText('Fix checkout tests')[0];

        const row = runName.closest('tr');

        expect(row).not.toBeNull();

        fireEvent.click(row!);

        expect(screen.getByRole('dialog')).toBeInTheDocument();

        expect(
            within(screen.getByRole('dialog')).getByText('Execution logs')
        ).toBeInTheDocument();

        expect(
            screen.getByText(/All 128 tests passed/)
        ).toBeInTheDocument();
    });
});

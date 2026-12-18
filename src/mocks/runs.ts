import type {Run} from '../types/run';

export const mockRuns: Run[] = [
    {
        id: 'run-1048',
        name: 'Auth refactor',
        repository: 'web-platform',
        branch: 'feat/auth-v2',
        status: 'running',
        createdAt: '2026-12-18T10:42:00.000Z',
        logs: ['[10:42:01] Initializing isolated runtime…', '[10:42:03] Installing dependencies', '[10:42:08] Reading repository instructions', '[10:42:14] Analyzing authentication module', '[10:42:21] Generating refactoring plan…']
    },
    {
        id: 'run-1047',
        name: 'Fix checkout tests',
        repository: 'payments',
        branch: 'fix/checkout-flaky-tests',
        status: 'succeeded',
        createdAt: '2026-12-18T09:18:00.000Z',
        durationSeconds: 184,
        logs: ['[09:18:00] Runtime created', '[09:18:12] Dependencies installed', '[09:19:04] Running checkout test suite', '[09:21:04] All 128 tests passed', '[09:21:04] Run completed successfully'],
        result: 'Checkout test suite is stable. Fixed 3 flaky tests and added 5 regression cases. All 128 tests are passing.'
    },
    {
        id: 'run-1046',
        name: 'Update dependencies',
        repository: 'api-service',
        branch: 'chore/dependency-refresh',
        status: 'queued',
        createdAt: '2026-12-18T08:56:00.000Z',
        logs: ['[08:56:00] Run accepted by scheduler', '[08:56:00] Waiting for an available worker']
    },
    {
        id: 'run-1045',
        name: 'Optimize image pipeline',
        repository: 'media-service',
        branch: 'perf/image-transform',
        status: 'failed',
        createdAt: '2026-12-17T16:32:00.000Z',
        durationSeconds: 96,
        logs: ['[16:32:00] Runtime created', '[16:32:11] Scanning image processing pipeline', '[16:32:48] Running benchmark suite', '[16:33:36] Error: memory limit exceeded', '[16:34:36] Run terminated with exit code 137'],
        result: 'The run failed because the benchmark process exceeded the configured memory limit. Consider processing images in smaller batches.'
    },
    {
        id: 'run-1044',
        name: 'Add user profile endpoint',
        repository: 'web-platform',
        branch: 'feat/user-profile-api',
        status: 'succeeded',
        createdAt: '2026-12-17T14:05:00.000Z',
        durationSeconds: 312,
        logs: ['[14:05:00] Starting agent', '[14:05:18] Inspecting API conventions', '[14:06:42] Implementing profile endpoint', '[14:09:10] Running lint and unit tests', '[14:10:12] All checks passed'],
        result: 'Implemented GET /api/users/:id/profile with validation, typed response and unit tests. Lint and test checks passed.'
    },
    {
        id: 'run-1043',
        name: 'Investigate memory leak',
        repository: 'worker-engine',
        branch: 'debug/memory-growth',
        status: 'queued',
        createdAt: '2026-12-17T12:41:00.000Z',
        logs: ['[12:41:00] Run accepted by scheduler', '[12:41:00] Waiting for an available worker']
    },
    {
        id: 'run-1042',
        name: 'Refresh design tokens',
        repository: 'design-system',
        branch: 'chore/tokens-v3',
        status: 'running',
        createdAt: '2026-12-17T11:24:00.000Z',
        logs: ['[11:24:00] Runtime created', '[11:24:08] Loading design token package', '[11:24:19] Comparing token definitions', '[11:24:31] Preparing migration changes…']
    },
    {
        id: 'run-1041',
        name: 'Generate API documentation',
        repository: 'api-service',
        branch: 'docs/openapi-refresh',
        status: 'succeeded',
        createdAt: '2026-12-16T17:50:00.000Z',
        durationSeconds: 128,
        logs: ['[17:50:00] Starting documentation agent', '[17:50:16] Reading OpenAPI schemas', '[17:51:42] Generating endpoint examples', '[17:52:08] Documentation generated'],
        result: 'Updated API documentation for 24 endpoints and generated request/response examples.'
    }
];

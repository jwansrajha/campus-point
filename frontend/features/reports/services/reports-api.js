export async function fetchReports() {
    const response = await fetch('/api/reports', {
        headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error('Could not load reports');

    const reports = await response.json();
    if (!Array.isArray(reports)) throw new Error('Expected a list of reports');
    return reports;
}

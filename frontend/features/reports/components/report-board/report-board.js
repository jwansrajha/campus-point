import { createReportCard } from './children/report-card/report-card.js';
import { createReportControls } from './children/report-controls/report-controls.js';
import { fetchReports } from '../../services/reports-api.js';
import { filterReports } from '../../utils/report-filters.js';

export function mountReportBoard(root) {
    const reportList = root.querySelector('#reports');
    const feedback = root.querySelector('#feedback');
    const retry = root.querySelector('#retry');
    const cardTemplate = root.querySelector('#report-card');
    const controls = createReportControls(root, renderReports);

    let reports = [];
    let loaded = false;

    function renderReports() {
        if (!loaded) return;

        const { selectedType, searchTerm } = controls.getFilters();
        const matches = filterReports(reports, selectedType, searchTerm);
        const cards = matches.map(report => createReportCard(cardTemplate, report));
        reportList.replaceChildren(...cards);

        if (!reports.length) {
            feedback.textContent = 'No reports have been posted yet.';
        } else if (!matches.length) {
            feedback.textContent = 'No reports match your search.';
        } else {
            feedback.textContent = matches.length === 1 ? '1 report' : `${matches.length} reports`;
        }
    }

    async function loadReports() {
        retry.hidden = true;
        feedback.textContent = 'Loading reports…';

        try {
            reports = await fetchReports();
            loaded = true;
            renderReports();
        } catch {
            loaded = false;
            reportList.replaceChildren();
            feedback.textContent = 'Could not load reports. Please try again.';
            retry.hidden = false;
        }
    }

    retry.addEventListener('click', loadReports);
    loadReports();
}

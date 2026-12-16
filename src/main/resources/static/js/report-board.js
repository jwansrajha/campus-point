import { createReportCard } from './report-card.js';
import { filterReports } from './report-filters.js';
import { fetchReports } from './reports-api.js';

const search = document.querySelector('#search');
const filterButtons = document.querySelectorAll('.filters button[data-type]');
const reportList = document.querySelector('#reports');
const feedback = document.querySelector('#feedback');
const retry = document.querySelector('#retry');
const cardTemplate = document.querySelector('#report-card');

let reports = [];
let selectedType = 'ALL';
let loaded = false;

function renderReports() {
    if (!loaded) return;

    const matches = filterReports(reports, selectedType, search.value);
    reportList.replaceChildren(...matches.map(report => createReportCard(cardTemplate, report)));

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

for (const button of filterButtons) {
    button.addEventListener('click', () => {
        selectedType = button.dataset.type;
        for (const filter of filterButtons) {
            filter.setAttribute('aria-pressed', String(filter === button));
        }
        renderReports();
    });
}

search.addEventListener('input', renderReports);
retry.addEventListener('click', loadReports);
loadReports();

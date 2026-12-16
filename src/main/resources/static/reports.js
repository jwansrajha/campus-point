const search = document.querySelector('#search');
const filters = document.querySelectorAll('[data-type]');
const reportList = document.querySelector('#reports');
const feedback = document.querySelector('#feedback');
const retry = document.querySelector('#retry');
const cardTemplate = document.querySelector('#report-card');

let reports = [];
let selectedType = 'ALL';
let loaded = false;

function renderReports() {
    if (!loaded) return;

    const query = search.value.trim().toLowerCase();
    const filtered = reports.filter(report => {
        const matchesType = selectedType === 'ALL' || report.type === selectedType;
        const text = [report.title, report.description, report.building, report.category].join(' ').toLowerCase();
        return matchesType && text.includes(query);
    });

    reportList.replaceChildren();
    for (const report of filtered) {
        const card = cardTemplate.content.cloneNode(true);
        const type = card.querySelector('.type');
        type.dataset.type = report.type;
        type.textContent = report.type === 'LOST' ? 'Lost' : 'Found';
        card.querySelector('.status').textContent = report.status === 'RESOLVED' ? 'Resolved' : 'Open';
        card.querySelector('h3').textContent = report.title;
        card.querySelector('.description').textContent = report.description;
        card.querySelector('.building').textContent = report.building;
        card.querySelector('.category').textContent = report.category;
        reportList.append(card);
    }

    if (!reports.length) {
        feedback.textContent = 'No reports have been posted yet.';
    } else if (!filtered.length) {
        feedback.textContent = 'No reports match your search.';
    } else {
        feedback.textContent = filtered.length === 1 ? '1 report' : filtered.length + ' reports';
    }
}

async function loadReports() {
    retry.hidden = true;
    feedback.textContent = 'Loading reports…';
    try {
        const response = await fetch('/api/reports', { headers: { Accept: 'application/json' } });
        if (!response.ok) throw new Error('Could not load reports');
        reports = await response.json();
        if (!Array.isArray(reports)) throw new Error('Expected a list of reports');
        loaded = true;
        renderReports();
    } catch {
        loaded = false;
        reportList.replaceChildren();
        feedback.textContent = 'Could not load reports. Please try again.';
        retry.hidden = false;
    }
}

for (const button of filters) {
    button.addEventListener('click', () => {
        selectedType = button.dataset.type;
        for (const filter of filters) {
            filter.setAttribute('aria-pressed', String(filter === button));
        }
        renderReports();
    });
}

search.addEventListener('input', renderReports);
retry.addEventListener('click', loadReports);
loadReports();

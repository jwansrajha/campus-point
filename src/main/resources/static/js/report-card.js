export function createReportCard(template, report) {
    const card = template.content.cloneNode(true);
    const type = card.querySelector('.type');

    type.dataset.type = report.type;
    type.textContent = report.type === 'LOST' ? 'Lost' : 'Found';
    card.querySelector('.status').textContent = report.status === 'RESOLVED' ? 'Resolved' : 'Open';
    card.querySelector('h3').textContent = report.title;
    card.querySelector('.description').textContent = report.description;
    card.querySelector('.building').textContent = report.building;
    card.querySelector('.category').textContent = report.category;

    return card;
}
